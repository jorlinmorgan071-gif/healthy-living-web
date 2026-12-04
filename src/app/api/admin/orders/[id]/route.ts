import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { orderUpdateSchema } from "@/lib/validation";

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await ctx.params;
    const body = await req.json();
    const parsed = orderUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status value" }, { status: 400 });
    }
    const order = await db.order.update({ where: { id }, data: parsed.data, include: { items: true } });
    return NextResponse.json({ order });
  } catch (e) {
    console.error("admin order PATCH failed", e);
    return NextResponse.json({ error: "Could not update order" }, { status: 500 });
  }
}
