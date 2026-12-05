import { db } from "@/lib/db";
import { toProductSpec } from "@/lib/products";
import { getPublicSettings, mpesaConfigured } from "@/lib/settings";
import type { ProductSpec, PublicSettings } from "@/types";

/**
 * Catalog source for the storefront.
 *
 * The ADMIN CONSOLE (a separate website, e.g. admin.yourdomain.com) is the
 * source of truth: this module pulls its public catalog endpoint and caches
 * it for a few seconds. If the admin is unreachable the storefront falls
 * back to its local database snapshot, so the shop never goes dark.
 *
 * Env:
 *   ADMIN_API_URL — base URL of the admin console (default localhost:3001)
 */

// production default: the deployed admin console (overridable via ADMIN_API_URL)
const ADMIN_API_URL =
  process.env.ADMIN_API_URL ||
  "https://admin-web-for-healthy-living-jorlinmorgan071-8198s-projects.vercel.app";
const CACHE_TTL_MS = 15_000;
const FETCH_TIMEOUT_MS = 3500;

export interface Catalog {
  products: ProductSpec[];
  settings: PublicSettings;
  source: "admin" | "local";
  fetchedAt: number;
}

let cache: Catalog | null = null;
let inflight: Promise<Catalog> | null = null;

function localCatalog(): Promise<Catalog> {
  return getPublicSettings().then((settings) => ({
    products: [] as ProductSpec[],
    settings,
    source: "local",
    fetchedAt: Date.now(),
  }));
}

async function localProducts(): Promise<ProductSpec[]> {
  try {
    const rows = await db.product.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return rows.map(toProductSpec);
  } catch {
    return [];
  }
}

async function fetchAdmin(): Promise<Catalog | null> {
  try {
    const res = await fetch(`${ADMIN_API_URL}/api/public/catalog`, {
      cache: "no-store",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: { accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data.products)) return null;
    return {
      products: data.products as ProductSpec[],
      settings: {
        ...(data.settings as PublicSettings),
        mpesaConfigured: mpesaConfigured(),
      },
      source: "admin",
      fetchedAt: Date.now(),
    };
  } catch {
    return null;
  }
}

/** Full catalog (products + settings) — admin first, local fallback. */
export async function getCatalog(): Promise<Catalog> {
  if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
    return cache;
  }
  if (inflight) return inflight;

  inflight = (async () => {
    let catalog = await fetchAdmin();
    if (!catalog) {
      // local fallback keeps the store alive when the admin is down
      const [products, settings] = await Promise.all([
        localProducts(),
        getPublicSettings().catch(() => null),
      ]);
      catalog = {
        products,
        settings:
          settings ?? (await localCatalog()).settings,
        source: "local",
        fetchedAt: Date.now(),
      };
    }
    cache = catalog;
    return catalog;
  })().finally(() => {
    inflight = null;
  });

  return inflight;
}

/** Drop the cache (called by /api/revalidate when the admin pings us). */
export function clearCatalogCache() {
  cache = null;
}

export function adminApiUrl(): string {
  return ADMIN_API_URL;
}

/** Forward an order to the admin console; false if it could not be delivered. */
export async function forwardOrderToAdmin(payload: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch(`${ADMIN_API_URL}/api/public/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Forward a contact message to the admin console; false if undeliverable. */
export async function forwardMessageToAdmin(payload: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch(`${ADMIN_API_URL}/api/public/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Push an M-Pesa payment-status update to the admin console. */
export async function pushPaymentStatusToAdmin(orderNumber: string, paymentStatus: string, desc?: string): Promise<void> {
  try {
    await fetch(`${ADMIN_API_URL}/api/public/orders/${encodeURIComponent(orderNumber)}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-sync-secret": process.env.SYNC_SECRET || "healthy-living-dev-sync",
      },
      body: JSON.stringify({ paymentStatus, mpesaResultDesc: desc }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    /* best-effort */
  }
}
