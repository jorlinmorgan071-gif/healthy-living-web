import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { settingsSchema } from "@/lib/validation";
import { setSetting, getSettingsMap, mpesaConfigured } from "@/lib/settings";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const map = await getSettingsMap();
  return NextResponse.json({
    settings: {
      whatsapp_number: map.whatsapp_number ?? "",
      store_email: map.store_email ?? "",
      store_location: map.store_location ?? "",
      delivery_fee: Number(map.delivery_fee ?? 200) || 0,
      delivery_note: map.delivery_note ?? "",
      allow_cod: (map.allow_cod ?? "true") === "true",
      allow_mpesa: (map.allow_mpesa ?? "true") === "true",
    },
    payment: { mpesaConfigured: mpesaConfigured(), env: process.env.MPESA_ENV === "production" ? "production" : "sandbox" },
  });
}

export async function PUT(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid settings" }, { status: 400 });
    }
    const d = parsed.data;
    const entries: [string, string][] = [];
    if (d.whatsapp_number !== undefined) entries.push(["whatsapp_number", d.whatsapp_number.trim()]);
    if (d.store_email !== undefined) entries.push(["store_email", d.store_email]);
    if (d.store_location !== undefined) entries.push(["store_location", d.store_location]);
    if (d.delivery_fee !== undefined) entries.push(["delivery_fee", String(Math.round(d.delivery_fee))]);
    if (d.delivery_note !== undefined) entries.push(["delivery_note", d.delivery_note]);
    if (d.allow_cod !== undefined) entries.push(["allow_cod", String(d.allow_cod)]);
    if (d.allow_mpesa !== undefined) entries.push(["allow_mpesa", String(d.allow_mpesa)]);
    for (const [key, value] of entries) await setSetting(key, value);
    return NextResponse.json({ ok: true, updated: entries.length });
  } catch (e) {
    console.error("admin settings PUT failed", e);
    return NextResponse.json({ error: "Could not save settings" }, { status: 500 });
  }
}
