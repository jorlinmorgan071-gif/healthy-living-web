"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Heart, Minus, MessageCircle, Plus, ShoppingBag, Sparkles, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/stores/cart";
import { useWishlist } from "@/stores/wishlist";
import { useUI } from "@/stores/ui";
import { CATEGORY_LABEL, type ProductSpec, type PublicSettings } from "@/types";
import { formatKSh, buildWhatsAppEnquiryMessage, buildOrderUrl } from "@/lib/whatsapp";
import { use3DCapable } from "@/hooks/use-3d-capable";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const ViewerScene = dynamic(() => import("@/components/three/viewer-scene"), {
  ssr: false,
  loading: () => null,
});

/* ------------------------------------------------------------------ */
/* swipeable visual gallery: 3D model first, then the real photographs */
/* ------------------------------------------------------------------ */

type Slide =
  | { kind: "3d"; label: "3D Model" }
  | { kind: "photo"; label: string; src: string; caption: string };

function ProductGallery({ product, capable }: { product: ProductSpec; capable: boolean }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, containScroll: "trimSnaps" });
  const [selected, setSelected] = useState(0);
  const tiltRef = useRef<HTMLDivElement>(null);

  const slides: Slide[] = useMemo(() => {
    const list: Slide[] = [];
    if (capable && product.label3d) list.push({ kind: "3d", label: "3D Model" });
    list.push({
      kind: "photo",
      label: "Real Product",
      src: product.image,
      caption: "Actual photograph of the product you will receive",
    });
    if (product.imageAlt) {
      list.push({
        kind: "photo",
        label: "Real Product",
        src: product.imageAlt,
        caption: "Actual photograph — alternate view",
      });
    }
    return list;
  }, [capable, product]);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const raf = requestAnimationFrame(onSelect); // defer initial sync (lint-safe)
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      cancelAnimationFrame(raf);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // 2.5D fallback: mouse tilt on photo slides
  const onTilt = (e: React.MouseEvent) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 8}deg) scale(1.03)`;
  };
  const resetTilt = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  const show3d = slides[selected]?.kind === "3d";

  return (
    <div className="absolute inset-0" role="region" aria-roledescription="carousel" aria-label={`${product.name} visuals`}>
      <div ref={emblaRef} className="absolute inset-0 overflow-hidden">
        <div className="flex h-full cursor-grab active:cursor-grabbing">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="relative min-w-0 flex-[0_0_100%] select-none"
              aria-hidden={i !== selected}
            >
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                style={{ background: `radial-gradient(circle, ${product.accent}26, transparent 70%)` }}
              />
              {slide.kind === "3d" ? (
                <ViewerScene product={product} className="absolute inset-0" />
              ) : (
                <div
                  className="absolute inset-0 flex items-center justify-center [perspective:1200px] p-8"
                  onMouseMove={onTilt}
                  onMouseLeave={resetTilt}
                  data-tilt={i}
                >
                  <motion.div
                    ref={i === selected ? tiltRef : undefined}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full max-w-[420px] transition-transform duration-300 ease-out"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <Image
                      src={slide.src}
                      alt={`${product.name} — real product photo`}
                      fill
                      sizes="(max-width: 1024px) 90vw, 520px"
                      priority={i === 0}
                      draggable={false}
                      className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.65)]"
                    />
                  </motion.div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* slide chips */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-2.5 p-4">
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full glass px-1.5 py-1.5">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            disabled={selected === 0}
            className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground disabled:opacity-25"
            aria-label="Previous view"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {slides.map((s, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] transition-all",
                i === selected
                  ? "bg-white/15 text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"
                  : "text-muted-foreground/70 hover:text-foreground"
              )}
              aria-label={`Show ${s.label} view ${i + 1}`}
              aria-current={i === selected}
            >
              {s.kind === "3d" && <Sparkles className="h-3 w-3 text-primary" aria-hidden />}
              {i === selected ? s.label : ""}
            </button>
          ))}
          <button
            onClick={() => emblaApi?.scrollNext()}
            disabled={selected === slides.length - 1}
            className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground disabled:opacity-25"
            aria-label="Next view"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <span className="rounded-full glass px-3 py-1 text-[0.62rem] text-muted-foreground">
          {show3d ? "Drag to rotate · swipe for real photos" : slides[selected]?.kind === "photo" ? "Swipe for the 3D model · move cursor to tilt" : "Swipe between views"}
        </span>
      </div>
    </div>
  );
}

export function ProductModal({
  products,
  settings,
}: {
  products: ProductSpec[];
  settings: PublicSettings;
}) {
  const ui = useUI();
  const product = ui.modal === "product" ? ui.product : null;

  const related = useMemo(() => {
    if (!product) return [];
    const same = products.filter((p) => p.slug !== product.slug && p.category === product.category);
    const rest = products.filter((p) => p.slug !== product.slug && p.category !== product.category);
    return [...same, ...rest].slice(0, 4);
  }, [product, products]);

  if (!product) return null;

  return (
    <ProductModalInner
      key={product.slug}
      product={product}
      related={related}
      settings={settings}
    />
  );
}

function ProductModalInner({
  product,
  related,
  settings,
}: {
  product: ProductSpec;
  related: ProductSpec[];
  settings: PublicSettings;
}) {
  const ui = useUI();
  const capable = use3DCapable();
  const add = useCart((s) => s.add);
  const wishlist = useWishlist();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const wished = wishlist.slugs.includes(product.slug);
  const out = product.stock <= 0;

  const enquiryUrl = settings.whatsappNumber
    ? buildOrderUrl(settings.whatsappNumber, buildWhatsAppEnquiryMessage(product.name, product.price))
    : null;

  return (
    <Dialog open onOpenChange={(open) => !open && ui.closeModal()}>
      <DialogContent
        className="max-h-[94svh] w-[min(96vw,1080px)] sm:max-w-[min(96vw,1080px)] overflow-y-auto rounded-3xl border-white/10 bg-[#0b0f16]/85 p-0 backdrop-blur-2xl sm:p-0 gap-0"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">{product.name}</DialogTitle>
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] lg:h-[88svh]">
          {/* Visual — swipeable 3D + real photos */}
          <div className="relative h-[46svh] overflow-hidden rounded-t-3xl bg-[#070a10] lg:rounded-l-3xl lg:rounded-tr-none lg:h-auto">
            <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4">
              <Badge variant="outline" className="border-white/15 bg-white/10 text-white backdrop-blur-md">
                {CATEGORY_LABEL[product.category]}
              </Badge>
            </div>
            <ProductGallery product={product} capable={capable} />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5 p-5 sm:p-7 lg:overflow-y-auto lg:pr-5 pb-6">
            <div>
              {product.variant && (
                <p className="eyebrow">{product.variant}</p>
              )}
              <h2 className="mt-1.5 font-display text-[clamp(1.35rem,3vw,2rem)] font-bold leading-tight text-foreground">
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-foreground">
                {formatKSh(product.price)}
              </span>
              {product.size && (
                <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-muted-foreground">
                  {product.size}
                </span>
              )}
              <span className={cn("text-xs font-medium", out ? "text-red-400" : "text-primary")}>
                {out ? "Out of stock" : product.stock <= 10 ? `Only ${product.stock} left` : "In stock"}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-foreground/85">{product.description}</p>

            {/* printed pack facts */}
            {product.specs.length > 0 && (
              <div className="rounded-2xl glass p-4">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  On the pack
                </p>
                <ul className="mt-2.5 flex flex-col gap-1.5">
                  {product.specs.slice(0, 6).map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs leading-relaxed text-foreground/80">
                      <span
                        aria-hidden
                        className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: product.accent }}
                      />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[0.65rem] leading-relaxed text-muted-foreground/70">
                  Printed text from the actual packaging — we never invent ingredients or claims.
                </p>
              </div>
            )}

            {/* quantity + actions */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-xl glass p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground disabled:opacity-30"
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-display font-bold" aria-live="polite">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                  disabled={quantity >= product.stock}
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                disabled={out}
                onClick={() => {
                  add(product, quantity);
                  toast({ title: "Added to cart", description: `${quantity} × ${product.name}` });
                  ui.closeModal();
                  ui.openCart();
                }}
                className="h-11 flex-1 min-w-[150px] rounded-xl bg-primary font-semibold text-primary-foreground hover:bg-emerald-500 active:scale-[0.98]"
              >
                <ShoppingBag className="mr-2 h-4 w-4" aria-hidden />
                Add to Cart
              </Button>
              <Button
                disabled={out}
                onClick={() => {
                  add(product, quantity);
                  ui.closeModal();
                  ui.openCheckout();
                }}
                className="h-11 flex-1 min-w-[140px] rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-[0_10px_36px_-10px_rgba(24,183,122,0.8)] hover:brightness-110 active:scale-[0.98]"
              >
                <Zap className="mr-2 h-4 w-4" aria-hidden />
                Buy Now
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => wishlist.toggle(product.slug)}
                className={cn(
                  "h-9 rounded-xl border-white/10 bg-white/5 text-xs",
                  wished && "border-rose-400/40 text-rose-300"
                )}
                aria-pressed={wished}
              >
                <Heart className={cn("mr-1.5 h-3.5 w-3.5", wished && "fill-current")} aria-hidden />
                {wished ? "Wishlisted" : "Add to Wishlist"}
              </Button>
              {enquiryUrl ? (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-9 rounded-xl border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-300 hover:bg-emerald-500/20"
                >
                  <a href={enquiryUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                    Enquire on WhatsApp
                  </a>
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  disabled
                  className="h-9 rounded-xl border-white/10 bg-white/5 text-xs text-muted-foreground"
                >
                  <MessageCircle className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                  WhatsApp not configured
                </Button>
              )}
            </div>

            <Separator className="bg-white/10" />

            {/* related */}
            <div>
              <p className="mb-3 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                You may also like
              </p>
              <div className="grid grid-cols-4 gap-2.5">
                {related.map((r) => (
                  <button
                    key={r.slug}
                    onClick={() => ui.openProduct(r)}
                    className="group flex flex-col items-center gap-1.5 rounded-xl glass p-2 transition-all hover:bg-white/10 hover:shadow-[0_0_24px_-6px_rgba(24,183,122,0.5)]"
                    aria-label={`View ${r.name}`}
                  >
                    <span className="relative aspect-square w-full">
                      <Image
                        src={r.image}
                        alt={r.name}
                        fill
                        sizes="120px"
                        className="object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </span>
                    <span className="text-[0.6rem] leading-tight text-muted-foreground line-clamp-2 group-hover:text-foreground">
                      {r.name.split("—")[0].trim()}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
