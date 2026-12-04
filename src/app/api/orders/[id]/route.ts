import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getPublicSettings } from "@/lib/settings";
import { whatsappUrlFromOrder } from "@/lib/whatsapp";

export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    const order = await db.order.findFirst({
      where: { OR: [{ id }, { orderNumber: id }] },
      include: { items: true },
    });
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    const settings = await getPublicSettings();
    return NextResponse.json({
      order: {
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        phone: order.phone,
        location: order.location,
        email: order.email,
        instructions: order.instructions,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        status: order.status,
        channel: order.channel,
        subtotal: order.subtotal,
        deliveryFee: order.deliveryFee,
        total: order.total,
        mpesaResultDesc: order.mpesaResultDesc,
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
      },
    });
  } catch (e) {
    console.error("order GET failed", e);
    return NextResponse.json({ error: "Could not load order" }, { status: 500 });
  }
}
