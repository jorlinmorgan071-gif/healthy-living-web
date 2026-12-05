import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { contactSchema } from "@/lib/validation";
import { forwardMessageToAdmin } from "@/lib/catalog";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid message" },
        { status: 400 }
      );
    }

    // the admin console is the inbox — forward there first
    const delivered = await forwardMessageToAdmin(parsed.data);
    if (delivered) {
      return NextResponse.json({ ok: true, delivered: true }, { status: 201 });
    }

    // admin unreachable → keep a local copy so nothing is lost
    try {
      await db.contactMessage.create({ data: parsed.data });
    } catch (e) {
      console.error("contact local fallback failed (admin unreachable, local DB unavailable)", e);
      return NextResponse.json(
        { error: "We could not deliver your message right now — please reach us on WhatsApp." },
        { status: 503 }
      );
    }
    return NextResponse.json({ ok: true, delivered: false }, { status: 201 });
  } catch (e) {
    console.error("contact POST failed", e);
    return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 500 });
  }
}
