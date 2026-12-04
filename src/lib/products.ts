import { db } from "@/lib/db";

export function generateOrderNumber(): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `HL-${code}`;
}

export function toProductSpec(p: {
  id: string; slug: string; name: string; category: string; variant: string | null;
  tagline: string | null; description: string; price: number; size: string | null;
  image: string; imageAlt: string | null; poster: string | null; label3d: string | null;
  shape: string; capColor: string; accent: string; specs: string | null;
  packaging: string | null; stock: number; badge: string | null;
  featured: boolean; active: boolean; sortOrder: number;
}) {
  let specs: string[] = [];
  try { specs = p.specs ? JSON.parse(p.specs) : []; } catch { specs = []; }
  return {
    ...p,
    category: p.category as "body" | "hair" | "skincare" | "lips" | "sun" | "hygiene",
    shape: p.shape as "bottle" | "tube" | "jar" | "pack",
    specs,
  };
}
