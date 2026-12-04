import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { startMpesaPayment } from "@/lib/mpesa";

// Re-trigger an STK Push for an existing pending order (e.g. user retries).
export async function POST(req: NextRequest) {
  try {
    const { orderNumber } = (await req.json()) as { orderNumber?: string };
    if (!orderNumber) {
      return NextResponse.json({ error: "orderNumber is required" }, { status: 400 });
    }
    const order = await db.order.findUnique({ where: { orderNumber } });
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    if (order.paymentStatus === "paid") {
      return NextResponse.json({ mpesa: { demo: false, ok: true, message: "This order is already paid." } });
    }
    const result = await startMpesaPayment({
      orderNumber: order.orderNumber,
      phone: order.phone,
      amount: order.total,
      orderId: order.id,
    });
    if (result.ok) {
      await db.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: "processing",
          mpesaCheckoutRequest: result.checkoutRequestId ?? null,
          mpesaMerchantRequest: result.merchantRequestId ?? null,
        },
      });
    }
    return NextResponse.json({ mpesa: result });
  } catch (e) {
    console.error("stk push failed", e);
    return NextResponse.json({ error: "Could not start M-Pesa request" }, { status: 500 });
  }
}
