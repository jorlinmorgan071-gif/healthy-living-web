import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkoutSchema, normalizePhone } from "@/lib/validation";
import { generateOrderNumber } from "@/lib/products";
import { getCatalog, forwardOrderToAdmin } from "@/lib/catalog";
import { whatsappUrlFromOrder } from "@/lib/whatsapp";
import type { OrderResult, ProductSpec } from "@/types";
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

    // settings come from the admin console (live) with a local fallback
    const catalog = await getCatalog();
    const settings = catalog.settings;
    if (data.paymentMethod === "mpesa" && !settings.allowMpesa) {
      return NextResponse.json({ error: "M-Pesa payments are currently unavailable" }, { status: 400 });
    }
    if (data.paymentMethod === "cod" && !settings.allowCod) {
      return NextResponse.json({ error: "Cash on delivery is currently unavailable" }, { status: 400 });
    }

    // Resolve items from the catalog (admin-first; local DB fallback)
    let productBySlug = new Map<string, ProductSpec & { id: string }>(
      catalog.products.map((p) => [p.slug, p as ProductSpec & { id: string }])
    );
    const missing = data.items.filter((i) => !productBySlug.has(i.slug));
    if (missing.length > 0 && catalog.source === "admin") {
      return NextResponse.json({ error: "A product in your cart is unavailable" }, { status: 400 });
    }
    if (missing.length > 0) {
      const rows = await db.product.findMany({ where: { slug: { in: missing.map((m) => m.slug) } } });
      for (const row of rows) productBySlug.set(row.slug, row as any);
    }
    for (const item of data.items) {
      const p = productBySlug.get(item.slug);
      if (!p || !p.active) {
        return NextResponse.json({ error: "A product in your cart is unavailable" }, { status: 400 });
      }
      if (p.stock < item.quantity) {
        return NextResponse.json({ error: `Only ${p.stock} × ${p.name} left in stock` }, { status: 400 });
      }
    }

    const subtotal = data.items.reduce(
      (s, i) => s + (productBySlug.get(i.slug)?.price ?? 0) * i.quantity,
      0
    );
    const deliveryFee = settings.deliveryFee;
    const total = subtotal + deliveryFee;
    const orderNumber = generateOrderNumber();

    const itemsOut = data.items.map((i) => {
      const p = productBySlug.get(i.slug)!;
      return {
        productId: p.id,
        name: p.name,
        unitPrice: p.price,
        quantity: i.quantity,
        image: p.image,
      };
    });

    const nowIso = new Date().toISOString();

    // M-Pesa STK push when configured — never fake a success
    let mpesaResult: import("@/lib/mpesa").MpesaResult | null = null;
    if (data.paymentMethod === "mpesa") {
      mpesaResult = await startMpesaPayment({
        orderNumber,
        phone,
        amount: total,
        orderId: orderNumber,
      });
    }
    const initialPaymentStatus =
      data.paymentMethod === "mpesa" && mpesaResult && !mpesaResult.demo && mpesaResult.ok
        ? "processing"
        : "pending";

    // ---- record the order on the ADMIN console (source of truth) ----
    const accepted = await forwardOrderToAdmin({
      orderNumber,
      customerName: data.customerName,
      phone,
      email: data.email || null,
      location: data.location,
      instructions: data.instructions || null,
      paymentMethod: data.paymentMethod,
      channel: "web",
      paymentStatus: initialPaymentStatus,
      subtotal,
      deliveryFee,
      total,
      items: itemsOut,
    });

    // ---- fallback: admin unreachable → local database ----
    // (and if the local DB is unavailable too — e.g. a fresh serverless
    // instance — the order still goes back to the customer with their
    // WhatsApp confirmation link, so the sale is never lost)
    let recordedVia: "admin" | "local" | "whatsapp" = accepted ? "admin" : "whatsapp";
    if (!accepted) {
      try {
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
            paymentStatus: initialPaymentStatus,
            subtotal,
            deliveryFee,
            total,
            items: {
              create: itemsOut.map((i) => ({
                productId: null,
                name: i.name,
                unitPrice: i.unitPrice,
                quantity: i.quantity,
                image: i.image,
              })),
            },
          },
          include: { items: true },
        });
        if (initialPaymentStatus === "processing" && mpesaResult && !mpesaResult.demo && mpesaResult.ok) {
          await db.order.update({
            where: { id: order.id },
            data: {
              mpesaCheckoutRequest: mpesaResult.checkoutRequestId ?? null,
              mpesaMerchantRequest: mpesaResult.merchantRequestId ?? null,
            },
          });
        }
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
        recordedVia = "local";
      } catch (e) {
        console.error("order local fallback failed (admin unreachable, local DB unavailable)", e);
      }
    }

    const result: OrderResult = {
      orderNumber,
      customerName: data.customerName,
      phone,
      location: data.location,
      email: data.email || null,
      instructions: data.instructions || null,
      paymentMethod: data.paymentMethod,
      paymentStatus: initialPaymentStatus,
      status: "new",
      channel: "web",
      subtotal,
      deliveryFee,
      total,
      items: itemsOut.map((i) => ({ name: i.name, unitPrice: i.unitPrice, quantity: i.quantity, image: i.image })),
      createdAt: nowIso,
      whatsappUrl: whatsappUrlFromOrder(
        {
          orderNumber,
          customerName: data.customerName,
          phone,
          email: data.email || null,
          instructions: data.instructions || null,
          paymentMethod: data.paymentMethod,
          paymentStatus: initialPaymentStatus,
          status: "new",
          channel: "web",
          subtotal,
          deliveryFee,
          total,
          items: itemsOut.map((i) => ({ name: i.name, unitPrice: i.unitPrice, quantity: i.quantity, image: i.image })),
          createdAt: nowIso,
        },
        settings.whatsappNumber
      ),
      mpesa: mpesaResult,
    };

    return NextResponse.json({ order: result, recorded: recordedVia }, { status: 201 });
  } catch (e) {
    console.error("order POST failed", e);
    return NextResponse.json({ error: "Could not place your order. Please try again." }, { status: 500 });
  }
}
