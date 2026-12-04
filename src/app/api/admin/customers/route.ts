import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const customers = await db.customer.findMany({ orderBy: { lastOrderAt: "desc" }, take: 200 });
    return NextResponse.json({ customers });
  } catch (e) {
    console.error("admin customers GET failed", e);
    return NextResponse.json({ error: "Could not load customers" }, { status: 500 });
  }
}
