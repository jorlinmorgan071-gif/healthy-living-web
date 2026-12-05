"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import type { ProductSpec, PublicSettings } from "@/types";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { BrandIntro, WhyUs } from "./brand-intro";
import { Showcase } from "./showcase";
import { Catalog } from "./catalog";
import { Story, Testimonials, FAQ } from "./story-sections";
import { ContactSection } from "./contact-section";
import { Footer } from "./footer";
import { WhatsAppFab } from "./whatsapp-fab";
import { CustomCursor } from "./cursor";
import { CartDrawer } from "./cart-drawer";
import { WishlistDrawer } from "./wishlist-drawer";
import { SearchDialog } from "./search-dialog";
import { CheckoutDialog } from "./checkout-dialog";
import { ProductModal } from "./product-modal";
import { useCart } from "@/stores/cart";
import { useWishlist } from "@/stores/wishlist";

const MARQUEE_ITEMS = [
  "Shea Butter",
  "SPF 50 Sunscreen",
  "Aloe Vera Shampoo",
  "Baby Body Oil",
  "Fresh Lips",
  "Mint & Rosemary",
  "Breathable Cotton",
  "Made in Kenya",
];

export function Storefront({
  initialProducts,
  initialSettings,
}: {
  initialProducts: ProductSpec[];
  initialSettings: PublicSettings;
}) {
  // Rehydrate persisted stores after mount (avoids SSR hydration mismatch)
  useEffect(() => {
    useCart.persist.rehydrate();
    useWishlist.persist.rehydrate();
  }, []);

  const { data: products } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("/api/products");
      const data = await res.json();
      return data.products as ProductSpec[];
    },
    initialData: initialProducts,
    staleTime: 120_000,
  });

  const { data: settings } = useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      const res = await fetch("/api/settings");
      const data = await res.json();
      return data.settings as PublicSettings;
    },
    initialData: initialSettings,
    staleTime: 120_000,
  });

  const flagship: ProductSpec | null =
    products.find((p) => p.slug === "shea-butter-vanilla") ?? products[0] ?? null;

  return (
    <div className="relative flex min-h-svh flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <Hero flagship={flagship} settings={settings} />

        {/* marquee strip */}
        <div
          aria-hidden
          className="relative border-y border-white/10 bg-white/[0.02] py-3.5 overflow-hidden"
        >
          <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap px-5">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-10 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                {item}
                <span className="h-1 w-1 rounded-full bg-primary/60" />
              </span>
            ))}
          </div>
        </div>

        <BrandIntro products={products} />
        <Showcase products={products} />
        <Catalog products={products} />
        <WhyUs />
        <Story flagship={flagship} />
        <Testimonials settings={settings} />
        <FAQ />
        <ContactSection settings={settings} />
      </main>

      <Footer products={products} settings={settings} />

      <WhatsAppFab settings={settings} />
      <CustomCursor />

      {/* overlays */}
      <CartDrawer settings={settings} />
      <WishlistDrawer products={products} />
      <SearchDialog products={products} />
      <CheckoutDialog settings={settings} products={products} />
      <ProductModal products={products} settings={settings} />
    </div>
  );
}
