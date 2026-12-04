import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const MAX_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED = ["image/png", "image/jpeg", "image/webp"];

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { dataUrl } = (await req.json()) as { dataUrl?: string };
    if (!dataUrl) return NextResponse.json({ error: "No image provided" }, { status: 400 });

    const match = /^data:([a-zA-Z0-9/+.-]+);base64,(.+)$/.exec(dataUrl);
    if (!match) return NextResponse.json({ error: "Invalid image data" }, { status: 400 });
    const mime = match[1];
    if (!ALLOWED.includes(mime)) {
      return NextResponse.json({ error: "Only PNG, JPEG or WebP images are allowed" }, { status: 400 });
    }
    const buffer = Buffer.from(match[2], "base64");
    if (buffer.byteLength > MAX_BYTES) {
      return NextResponse.json({ error: "Image is larger than 8MB" }, { status: 400 });
    }

    // Process with sharp: resize sensibly, convert to optimized webp
    const sharp = (await import("sharp")).default;
    const slug = `upl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    const path = `/uploads/${slug}.webp`;
    const dir = process.cwd() + "/public/uploads";
    const fs = await import("fs");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    await sharp(buffer)
      .resize({ width: 900, height: 1400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 86 })
      .toFile(`${dir}/${slug}.webp`);

    return NextResponse.json({ path }, { status: 201 });
  } catch (e) {
    console.error("admin upload failed", e);
    return NextResponse.json({ error: "Could not upload image" }, { status: 500 });
  }
}
