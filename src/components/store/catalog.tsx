"use client";

import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Heart, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Toggle } from "@/components/ui/toggle";
import { useCart } from "@/stores/cart";
import { useWishlist } from "@/stores/wishlist";
import { useUI } from "@/stores/ui";
import { CATEGORIES, CATEGORY_LABEL, type Category, type ProductSpec } from "@/types";
import { formatKSh } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

export function Catalog({ products }: { products: ProductSpec[] }) {
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const priceMax = useMemo(() => Math.max(...products.map((p) => p.price), 100), [products]);
  const effectiveMax = maxPrice ?? priceMax;

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.variant ?? "").toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.tagline ?? "").toLowerCase().includes(q)
      );
    }
    list = list.filter((p) => p.price <= effectiveMax);
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder);
    }
    return list;
  }, [products, category, query, sort, effectiveMax]);

  return (
    <section id="shop" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col gap-3"
        >
          <p className="eyebrow">The Shop</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-tight">
              Everyday <span className="text-gradient">essentials</span>
            </h2>
            <p className="text-sm text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "product" : "products"} · prices in KSh
            </p>
          </div>
        </motion.div>

        {/* filter bar */}
        <div className="mt-8 glass rounded-2xl p-3 sm:p-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shea butter, sunscreen, lip balm…"
                className="rounded-xl border-white/10 bg-white/5 pl-9 text-sm placeholder:text-muted-foreground/70 focus-visible:ring-primary/50"
                aria-label="Search products"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="w-[170px] rounded-xl border-white/10 bg-white/5 text-sm" aria-label="Sort products">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent className="border-white/10 bg-popover backdrop-blur-xl">
                <SelectItem value="featured">Featured first</SelectItem>
                <SelectItem value="price-asc">Price: low to high</SelectItem>
                <SelectItem value="price-desc">Price: high to low</SelectItem>
                <SelectItem value="name">Name A–Z</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters((s) => !s)}
              className={cn(
                "h-10 rounded-xl border-white/10 bg-white/5",
                showFilters && "border-primary/40 text-primary"
              )}
              aria-expanded={showFilters}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">Filters</span>
            </Button>
          </div>

          {/* category pills */}
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="tablist" aria-label="Product categories">
            {CATEGORIES.map((c) => (
              <Toggle
                key={c.value}
                variant="outline"
                size="sm"
                pressed={category === c.value}
                onPressedChange={() => setCategory(c.value)}
                className="shrink-0 rounded-full border-white/10 bg-white/5 px-4 text-xs font-medium data-[state=on]:border-primary/50 data-[state=on]:bg-primary/15 data-[state=on]:text-primary"
                aria-label={`Filter: ${c.label}`}
              >
                {c.label}
              </Toggle>
            ))}
          </div>

          {/* price filter */}
          <AnimatePresence initial={false}>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                  <span className="text-xs font-medium text-muted-foreground">Max price</span>
                  <Slider
                    value={[effectiveMax]}
                    min={100}
                    max={priceMax}
                    step={50}
                    onValueChange={([v]) => setMaxPrice(v)}
                    className="w-52"
                    aria-label="Maximum price filter"
                  />
                  <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-semibold text-primary">
                    {formatKSh(effectiveMax)}
                  </span>
                  {(maxPrice !== null || category !== "all" || query) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 rounded-lg text-xs text-muted-foreground"
                      onClick={() => {
                        setMaxPrice(null);
                        setCategory("all");
                        setQuery("");
                      }}
                    >
                      Reset filters
                    </Button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* grid */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <ProductCard key={product.slug} product={product} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-lg font-medium text-foreground">No products match your filters</p>
            <p className="mt-2 text-sm text-muted-foreground">Try a different search or reset the filters.</p>
            <Button
              variant="outline"
              className="mt-5 rounded-xl border-white/10 bg-white/5"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setMaxPrice(null);
              }}
            >
              Reset filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductCard({ product, index = 0 }: { product: ProductSpec; index?: number }) {
  const add = useCart((s) => s.add);
  const wishlist = useWishlist();
  const ui = useUI();
  const { toast } = useToast();
  const wished = wishlist.slugs.includes(product.slug);
  const out = product.stock <= 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 34, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl glass-deep p-5 transition-shadow duration-500 hover:border-white/20 hover:shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]"
      style={{ ["--card-accent" as string]: product.accent }}
    >
      {/* hover border illumination */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${product.accent}55, 0 0 44px -10px ${product.accent}40` }}
      />
      {product.badge && (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-primary/20 border border-primary/40 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-md">
          {product.badge}
        </span>
      )}
      {out && (
        <span className="absolute right-4 top-4 z-10 rounded-full bg-red-500/15 border border-red-400/40 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-red-300">
          Sold out
        </span>
      )}

      {/* image */}
      <button
        onClick={() => ui.openProduct(product)}
        className="relative mx-auto aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent"
        aria-label={`View ${product.name}`}
      >
        <div
          aria-hidden
          className="absolute left-1/2 top-[55%] h-24 w-[70%] -translate-x-1/2 rounded-[100%] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
          style={{ background: `radial-gradient(ellipse, ${product.accent}33, transparent 70%)` }}
        />
        <motion.div layout="position" className="absolute inset-4">
          <Image
            src={product.image}
            alt={`${product.name} — Healthy Living`}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1280px) 40vw, 24vw"
            className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
          />
        </motion.div>
      </button>

      {/* meta */}
      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {CATEGORY_LABEL[product.category]}
          </span>
          <button
            onClick={() => {
              wishlist.toggle(product.slug);
              toast({
                title: wished ? "Removed from wishlist" : "Saved to wishlist",
                description: product.name,
              });
            }}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
            className={cn(
              "rounded-full p-1.5 transition-all hover:scale-110 active:scale-95",
              wished ? "text-rose-400" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Heart className={cn("h-4 w-4", wished && "fill-current")} />
          </button>
        </div>
        <h3 className="font-display text-[0.98rem] font-semibold leading-snug text-foreground line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
          {product.tagline ?? product.description}
        </p>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="font-display text-lg font-bold text-foreground">{formatKSh(product.price)}</span>
          {product.size && <span className="text-[0.68rem] text-muted-foreground">{product.size}</span>}
        </div>
      </div>

      {/* actions */}
      <div className="mt-4 flex gap-2 opacity-90 transition-opacity">
        <Button
          onClick={() => ui.openProduct(product)}
          variant="outline"
          size="sm"
          className="h-9 flex-1 rounded-xl border-white/10 bg-white/5 text-xs font-medium hover:bg-white/10"
        >
          <Eye className="mr-1.5 h-3.5 w-3.5" aria-hidden />
          Quick View
        </Button>
        <Button
          disabled={out}
          onClick={() => {
            add(product);
            toast({
              title: "Added to cart",
              description: `${product.name} · ${formatKSh(product.price)}`,
            });
          }}
          size="sm"
          className="h-9 flex-1 rounded-xl bg-primary/90 text-xs font-semibold text-primary-foreground hover:bg-primary active:scale-[0.97] disabled:opacity-40"
        >
          <Plus className="mr-1.5 h-3.5 w-3.5" aria-hidden />
          Add to Cart
        </Button>
      </div>
    </motion.article>
  );
}
