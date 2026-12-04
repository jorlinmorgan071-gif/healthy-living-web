import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { toProductSpec } from "@/lib/products";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeInactive = searchParams.get("all") === "1";

    const products = await db.product.findMany({
      where: includeInactive ? {} : { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return NextResponse.json({ products: products.map(toProductSpec) });
  } catch (e) {
    console.error("products GET failed", e);
    return NextResponse.json({ error: "Could not load products" }, { status: 500 });
  }
}
