import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const messages = await db.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
    return NextResponse.json({ messages });
  } catch (e) {
    console.error("admin messages GET failed", e);
    return NextResponse.json({ error: "Could not load messages" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id, read } = (await req.json()) as { id?: string; read?: boolean };
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
    await db.contactMessage.update({ where: { id }, data: { read: read ?? true } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("admin messages PATCH failed", e);
    return NextResponse.json({ error: "Could not update message" }, { status: 500 });
  }
}
