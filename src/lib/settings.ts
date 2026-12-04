import { db } from "@/lib/db";
import type { PublicSettings } from "@/types";

export async function getSettingsMap(): Promise<Record<string, string>> {
  const rows = await db.setting.findMany();
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return map;
}

export async function getPublicSettings(): Promise<PublicSettings> {
  const map = await getSettingsMap();
  return {
    whatsappNumber: map.whatsapp_number ?? "",
    storeEmail: map.store_email ?? "",
    storeLocation: map.store_location ?? "Nairobi, Kenya",
    deliveryFee: Number(map.delivery_fee ?? 200) || 0,
    deliveryNote: map.delivery_note ?? "Standard courier delivery within Kenya.",
    allowCod: (map.allow_cod ?? "true") === "true",
    allowMpesa: (map.allow_mpesa ?? "true") === "true",
    mpesaConfigured: mpesaConfigured(),
    heroHeadline: map.hero_headline ?? "YOUR HEALTH. YOUR BEAUTY. YOUR LIVING.",
    heroSub: map.hero_sub ?? "Discover everyday essentials crafted to nourish, protect and enhance your lifestyle.",
  };
}

export async function setSetting(key: string, value: string) {
  await db.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
}

export function mpesaConfigured(): boolean {
  return Boolean(
    process.env.MPESA_CONSUMER_KEY &&
    process.env.MPESA_CONSUMER_SECRET &&
    process.env.MPESA_SHORTCODE &&
    process.env.MPESA_PASSKEY
  );
}
