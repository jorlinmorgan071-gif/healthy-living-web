"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, UserRound, Menu, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart, cartCount } from "@/stores/cart";
import { useWishlist } from "@/stores/wishlist";
import { useUI } from "@/stores/ui";
import { BrandLogo } from "./brand-logo";
import { cn } from "@/lib/utils";

// In production set NEXT_PUBLIC_ADMIN_URL to the console's domain.
// In the sandbox we route through the gateway (?XTransformPort=3001).
const ADMIN_PORTAL_URL = process.env.NEXT_PUBLIC_ADMIN_URL || "/?XTransformPort=3001";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#shop" },
  { label: "Categories", href: "#collection" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lines = useCart((s) => s.lines);
  const wishlistSlugs = useWishlist((s) => s.slugs);
  const ui = useUI();
  const count = cartCount(lines);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        ui.openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ui]);

  const go = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none"
    >
      <nav
        aria-label="Main navigation"
        className={cn(
          "pointer-events-auto flex w-full max-w-7xl items-center justify-between gap-2 rounded-2xl px-3 py-2.5 sm:px-5 transition-all duration-500",
          scrolled
            ? "glass-strong shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)]"
            : "border border-transparent bg-transparent backdrop-blur-0"
        )}
      >
        <button
          onClick={() => go("#home")}
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-primary"
          aria-label="Healthy Living — back to top"
        >
          <BrandLogo compact={scrolled} />
        </button>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => go(link.href)}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-px h-px scale-x-0 bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <IconBtn label="Search products (Ctrl+K)" onClick={ui.openSearch}>
            <Search className="h-[1.05rem] w-[1.05rem]" />
          </IconBtn>
          <IconBtn label="Wishlist" onClick={ui.openWishlist} badge={wishlistSlugs.length || undefined}>
            <Heart className="h-[1.05rem] w-[1.05rem]" />
          </IconBtn>
          <IconBtn label={`Cart, ${count} items`} onClick={ui.openCart} badge={count || undefined}>
            <ShoppingBag className="h-[1.05rem] w-[1.05rem]" />
          </IconBtn>
          <a
            href={ADMIN_PORTAL_URL}
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-white/10"
            aria-label="Staff portal (admin console)"
            title="Staff portal"
          >
            <UserRound className="h-[1.05rem] w-[1.05rem]" />
          </a>

          <Button
            onClick={() => go("#shop")}
            size="sm"
            className="ml-1 hidden md:inline-flex rounded-xl bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 hover:text-white shadow-none font-semibold"
          >
            <Leaf className="h-4 w-4" aria-hidden />
            Shop Now
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-white/10"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-white/10 bg-[#0b0f16]/95 backdrop-blur-2xl p-6 flex flex-col"
            >
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <div className="mb-8">
                <BrandLogo />
              </div>
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ x: 24, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <button
                      onClick={() => go(link.href)}
                      className="w-full rounded-xl px-4 py-3 text-left text-lg font-medium text-foreground/90 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-2 pt-6 border-t border-white/10">
                <Button onClick={() => go("#shop")} className="rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-emerald-400">
                  Shop Now
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="rounded-xl border-white/15 bg-white/5"
                >
                  <a href={ADMIN_PORTAL_URL} onClick={() => setMobileOpen(false)}>
                    <UserRound className="h-4 w-4" /> Staff Portal
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}

function IconBtn({
  children,
  label,
  onClick,
  badge,
  className,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  badge?: number;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-white/10 hover:text-foreground active:scale-95",
        className
      )}
    >
      {children}
      <AnimatePresence>
        {badge ? (
          <motion.span
            key={badge}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-foreground shadow-[0_0_12px_rgba(24,183,122,0.6)]"
          >
            {badge}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}
