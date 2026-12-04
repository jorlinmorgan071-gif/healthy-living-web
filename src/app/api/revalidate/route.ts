import { NextRequest, NextResponse } from "next/server";
import { clearCatalogCache, getCatalog } from "@/lib/catalog";

/**
 * On-demand sync target. The ADMIN console calls this (with the shared
 * x-sync-secret) right after catalog changes so the storefront drops its
 * cache and pulls fresh data on the very next request.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SYNC_SECRET || "healthy-living-dev-sync";
  if (req.headers.get("x-sync-secret") !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  clearCatalogCache();
  const catalog = await getCatalog();
  return NextResponse.json({
    ok: true,
    source: catalog.source,
    products: catalog.products.length,
    revalidatedAt: new Date().toISOString(),
  });
}

export async function GET() {
  const catalog = await getCatalog();
  return NextResponse.json({
    ok: true,
    source: catalog.source,
    products: catalog.products.length,
    cachedAt: new Date(catalog.fetchedAt).toISOString(),
  });
}
