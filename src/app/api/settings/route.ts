import { NextResponse } from "next/server";
import { getCatalog } from "@/lib/catalog";

export async function GET() {
  try {
    const catalog = await getCatalog();
    return NextResponse.json(
      { settings: catalog.settings, source: catalog.source },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (e) {
    console.error("settings GET failed", e);
    return NextResponse.json({ error: "Could not load settings" }, { status: 500 });
  }
}
