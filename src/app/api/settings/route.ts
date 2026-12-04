import { NextResponse } from "next/server";
import { getPublicSettings } from "@/lib/settings";

export async function GET() {
  try {
    const settings = await getPublicSettings();
    return NextResponse.json({ settings });
  } catch (e) {
    console.error("settings GET failed", e);
    return NextResponse.json({ error: "Could not load settings" }, { status: 500 });
  }
}
