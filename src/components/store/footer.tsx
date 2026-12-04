"use client";

import { ArrowUp } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABEL, type ProductSpec, type PublicSettings } from "@/types";
import { buildOrderUrl } from "@/lib/whatsapp";

const ADMIN_PORTAL_URL = process.env.NEXT_PUBLIC_ADMIN_URL || "/admin-portal";

const SHOP_LINKS = [
  { label: "All Products", href: "#shop" },
  { label: "The Collection", href: "#collection" },
  { label: "Our Story", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function Footer({
  products,
  settings,
}: {
  products: ProductSpec[];
  settings: PublicSettings;
}) {
  const year = new Date().getFullYear();
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const whatsappUrl = settings.whatsappNumber
    ? buildOrderUrl(settings.whatsappNumber, "Hello Healthy Living!")
    : null;

  return (
    <footer className="relative mt-8 border-t border-white/10 bg-[#06090d]/80 backdrop-blur-xl">
      {/* top glow line */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">
              Premium everyday wellness essentials — body, hair, lip, sun and hygiene care, made in
              Kenya. Your health is your wealth.
            </p>
          </div>

          <nav aria-label="Shop links">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">Shop</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {SHOP_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-foreground/75 transition-colors hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Product categories">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">Categories</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {categories.map((c) => (
                <li key={c}>
                  <a href="#shop" className="text-sm text-foreground/75 transition-colors hover:text-primary">
                    {CATEGORY_LABEL[c]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">Contact</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <a href={`mailto:${settings.storeEmail}`} className="text-foreground/75 transition-colors hover:text-primary">
                  {settings.storeEmail}
                </a>
              </li>
              <li className="text-foreground/75">{settings.storeLocation}</li>
              {whatsappUrl ? (
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                    WhatsApp us
                  </a>
                </li>
              ) : (
                <li className="text-muted-foreground/60">WhatsApp: to be configured</li>
              )}
            </ul>
            <Button
              variant="outline"
              size="sm"
              className="mt-5 rounded-xl border-white/10 bg-white/5 text-xs"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp className="mr-1.5 h-3.5 w-3.5" aria-hidden />
              Back to top
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[0.7rem] text-muted-foreground/70 sm:flex-row">
          <p>© {year} Healthy Living · Healthy Living Awareness, Nairobi, Kenya</p>
          <p className="flex items-center gap-3">
            <span>Prices in Kenyan Shillings (KSh) · Pack artwork from real product photographs</span>
            <a
              href={ADMIN_PORTAL_URL}
              className="rounded-lg px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground/50 transition-colors hover:text-primary"
              aria-label="Staff portal (admin console)"
            >
              Staff
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
