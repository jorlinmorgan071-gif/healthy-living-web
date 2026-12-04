import { NextRequest, NextResponse } from "next/server";
import { getCatalog } from "@/lib/catalog";
import { db } from "@/lib/db";
import { toProductSpec } from "@/lib/products";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeInactive = searchParams.get("all") === "1";
    const catalog = await getCatalog();
    // the admin's public catalog only lists active products; `all=1` falls
    // back to the local snapshot for inactive listings
    if (includeInactive) {
      const rows = await db.product.findMany({
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      });
      return NextResponse.json(
        { products: rows.map(toProductSpec), source: "local" },
        { headers: { "Cache-Control": "no-store" } }
      );
    }
    return NextResponse.json(
      { products: catalog.products, source: catalog.source },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (e) {
    console.error("products GET failed", e);
    return NextResponse.json({ error: "Could not load products" }, { status: 500 });
  }
}
