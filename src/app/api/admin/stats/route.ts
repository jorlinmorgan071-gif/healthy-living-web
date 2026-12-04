import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const [totalOrders, newOrders, deliveredOrders, paidRevenue, pendingPayment, totalCustomers, activeProducts, lowStock, recentOrders, topProducts] =
      await Promise.all([
        db.order.count(),
        db.order.count({ where: { status: "new" } }),
        db.order.count({ where: { status: "delivered" } }),
        db.order.aggregate({ where: { paymentStatus: "paid" }, _sum: { total: true } }),
        db.order.count({ where: { paymentStatus: "pending" } }),
        db.customer.count(),
        db.product.count({ where: { active: true } }),
        db.product.findMany({ where: { stock: { lte: 10 } }, take: 10, select: { name: true, stock: true, slug: true } }),
        db.order.findMany({ orderBy: { createdAt: "desc" }, take: 8, include: { items: true } }),
        db.orderItem.groupBy({
          by: ["name", "image"],
          _sum: { quantity: true },
          _count: { _all: true },
          orderBy: { _sum: { quantity: "desc" } },
          take: 6,
        }),
      ]);

    // Revenue by day (last 14 days)
    const since = new Date(Date.now() - 1000 * 60 * 60 * 24 * 13);
    since.setHours(0, 0, 0, 0);
    const orders = await db.order.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true, total: true, paymentStatus: true },
    });
    const byDay: Record<string, { revenue: number; orders: number }> = {};
    for (const o of orders) {
      const key = o.createdAt.toISOString().slice(0, 10);
      byDay[key] ??= { revenue: 0, orders: 0 };
      byDay[key].orders += 1;
      if (o.paymentStatus === "paid") byDay[key].revenue += o.total;
    }

    return NextResponse.json({
      stats: {
        totalOrders,
        newOrders,
        deliveredOrders,
        paidRevenue: paidRevenue._sum.total ?? 0,
        pendingPayment,
        totalCustomers,
        activeProducts,
        lowStock,
      },
      recentOrders,
      topProducts,
      revenueByDay: byDay,
    });
  } catch (e) {
    console.error("admin stats GET failed", e);
    return NextResponse.json({ error: "Could not load stats" }, { status: 500 });
  }
}
