import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkoutSchema, normalizePhone } from "@/lib/validation";
import { generateOrderNumber } from "@/lib/products";
import { getPublicSettings } from "@/lib/settings";
import { whatsappUrlFromOrder } from "@/lib/whatsapp";
import type { OrderResult } from "@/types";
import { startMpesaPayment } from "@/lib/mpesa";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid checkout details" },
        { status: 400 }
      );
    }
    const data = parsed.data;
    const phone = normalizePhone(data.phone);
    if (!phone) {
      return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
    }

    const settings = await getPublicSettings();
    if (data.paymentMethod === "mpesa" && !settings.allowMpesa) {
      return NextResponse.json({ error: "M-Pesa payments are currently unavailable" }, { status: 400 });
    }
    if (data.paymentMethod === "cod" && !settings.allowCod) {
      return NextResponse.json({ error: "Cash on delivery is currently unavailable" }, { status: 400 });
    }

    // Resolve items & validate stock
    const slugs = data.items.map((i) => i.slug);
    const products = await db.product.findMany({ where: { slug: { in: slugs } } });
    if (products.length === 0) {
      return NextResponse.json({ error: "Products in your cart are no longer available" }, { status: 400 });
    }
    const productBySlug = new Map(products.map((p) => [p.slug, p]));
    for (const item of data.items) {
      const p = productBySlug.get(item.slug);
      if (!p || !p.active) {
        return NextResponse.json({ error: "A product in your cart is unavailable" }, { status: 400 });
      }
      if (p.stock < item.quantity) {
        return NextResponse.json({ error: `Only ${p.stock} × ${p.name} left in stock` }, { status: 400 });
      }
    }

    const subtotal = data.items.reduce((s, i) => s + (productBySlug.get(i.slug)?.price ?? 0) * i.quantity, 0);
    const deliveryFee = settings.deliveryFee;
    const total = subtotal + deliveryFee;
    const orderNumber = generateOrderNumber();

    const order = await db.order.create({
      data: {
        orderNumber,
        customerName: data.customerName,
        phone,
        email: data.email || null,
        location: data.location,
        instructions: data.instructions || null,
        paymentMethod: data.paymentMethod,
        channel: "web",
        subtotal,
        deliveryFee,
        total,
        items: {
          create: data.items.map((i) => {
            const p = productBySlug.get(i.slug)!;
            return {
              productId: p.id,
              name: p.name,
              unitPrice: p.price,
              quantity: i.quantity,
              image: p.image,
            };
          }),
        },
      },
      include: { items: true },
    });

    // Update customer record
    await db.customer.upsert({
      where: { phone },
      update: {
        ordersCount: { increment: 1 },
        totalSpent: { increment: total },
        lastOrderAt: new Date(),
        name: data.customerName,
        email: data.email || undefined,
      },
      create: { phone, name: data.customerName, email: data.email || null, totalSpent: total },
    });

    // M-Pesa STK push when configured — never fake a success
    let mpesaResult: import("@/lib/mpesa").MpesaResult | null = null;
    if (data.paymentMethod === "mpesa") {
      mpesaResult = await startMpesaPayment({
        orderNumber,
        phone,
        amount: total,
        orderId: order.id,
      });
      if (mpesaResult && !mpesaResult.demo && mpesaResult.ok) {
        await db.order.update({
          where: { id: order.id },
          data: {
            paymentStatus: "processing",
            mpesaCheckoutRequest: mpesaResult.checkoutRequestId ?? null,
            mpesaMerchantRequest: mpesaResult.merchantRequestId ?? null,
          },
        });
      }
    }

    const result: OrderResult = {
      orderNumber,
      customerName: order.customerName,
      phone: order.phone,
      location: order.location,
      email: order.email,
      instructions: order.instructions,
      paymentMethod: order.paymentMethod,
      paymentStatus:
        data.paymentMethod === "mpesa" && mpesaResult && !mpesaResult.demo && mpesaResult.ok
          ? "processing"
          : order.paymentStatus,
      status: order.status,
      channel: order.channel,
      subtotal,
      deliveryFee,
      total,
      items: order.items.map((i) => ({ name: i.name, unitPrice: i.unitPrice, quantity: i.quantity, image: i.image })),
      createdAt: order.createdAt.toISOString(),
      whatsappUrl: whatsappUrlFromOrder(
        {
          ...order,
          items: order.items.map((i) => ({ name: i.name, unitPrice: i.unitPrice, quantity: i.quantity, image: i.image })),
          createdAt: order.createdAt.toISOString(),
        },
        settings.whatsappNumber
      ),
      mpesa: mpesaResult,
    };

    return NextResponse.json({ order: result }, { status: 201 });
  } catch (e) {
    console.error("order POST failed", e);
    return NextResponse.json({ error: "Could not place your order. Please try again." }, { status: 500 });
  }
}
