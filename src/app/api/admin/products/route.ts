import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { productSchema } from "@/lib/validation";
import { toProductSpec } from "@/lib/products";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const products = await db.product.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return NextResponse.json({ products: products.map(toProductSpec) });
}

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid product" }, { status: 400 });
    }
    const d = parsed.data;
    const existing = await db.product.findUnique({ where: { slug: d.slug } });
    if (existing) {
      return NextResponse.json({ error: "A product with this slug already exists" }, { status: 409 });
    }
    const product = await db.product.create({
      data: {
        ...d,
        variant: d.variant ?? null,
        tagline: d.tagline ?? null,
        size: d.size ?? null,
        imageAlt: d.imageAlt ?? null,
        poster: d.poster ?? null,
        label3d: d.label3d ?? null,
        specs: d.specs && d.specs.length ? JSON.stringify(d.specs) : null,
        packaging: d.packaging ?? null,
        badge: d.badge ?? null,
      },
    });
    return NextResponse.json({ product: toProductSpec(product) }, { status: 201 });
  } catch (e) {
    console.error("admin product POST failed", e);
    return NextResponse.json({ error: "Could not create product" }, { status: 500 });
  }
}
