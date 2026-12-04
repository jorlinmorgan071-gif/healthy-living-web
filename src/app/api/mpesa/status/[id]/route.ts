import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { queryStkStatus } from "@/lib/mpesa";

// Poll M-Pesa STK status for an order (used when no public callback URL exists).
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    const order = await db.order.findFirst({ where: { OR: [{ id }, { orderNumber: id }] } });
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    if (order.paymentMethod !== "mpesa" || !order.mpesaCheckoutRequest) {
      return NextResponse.json({ paymentStatus: order.paymentStatus, orderNumber: order.orderNumber });
    }
    if (order.paymentStatus === "paid" || order.paymentStatus === "failed") {
      return NextResponse.json({
        paymentStatus: order.paymentStatus,
        orderNumber: order.orderNumber,
        resultDesc: order.mpesaResultDesc,
      });
    }
    const result = await queryStkStatus(order.mpesaCheckoutRequest);
    if (result && (result.ResultCode === "0" || result.ResultCode === "1032" || result.ResultCode === "1037" || result.ResultCode === "1" || result.ResultCode === "1025" || result.ResultCode === "1001")) {
      const paid = result.ResultCode === "0";
      await db.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: paid ? "paid" : "failed",
          mpesaResultDesc: result.ResultDesc,
        },
      });
      return NextResponse.json({ paymentStatus: paid ? "paid" : "failed", orderNumber: order.orderNumber, resultDesc: result.ResultDesc });
    }
    return NextResponse.json({ paymentStatus: order.paymentStatus, orderNumber: order.orderNumber });
  } catch (e) {
    console.error("mpesa status failed", e);
    return NextResponse.json({ error: "Could not check payment status" }, { status: 500 });
  }
}
