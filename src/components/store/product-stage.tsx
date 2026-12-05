"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import type { ProductSpec } from "@/types";
import { PImg } from "./p-img";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), {
  ssr: false,
  loading: () => null,
});
const ViewerScene = dynamic(() => import("@/components/three/viewer-scene"), {
  ssr: false,
  loading: () => null,
});

/**
 * ProductStage — the swipeable product centrepiece.
 *
 *  Slide 1 (primary): the REAL product photograph sitting on a premium glass
 *    card — exactly where the 3D bottle used to sit.
 *  Slide 2 (beside): the interactive 3D model, visible as a peeking card
 *    next to the photo; swipe / drag / tap to bring it forward.
 *
 * On devices that cannot run WebGL the stage stays photo-only.
 */
export function ProductStage({
  product,
  capable,
  variant = "hero",
  paused = false,
  className,
}: {
  product: ProductSpec;
  capable: boolean;
  variant?: "hero" | "viewer";
  paused?: boolean;
  className?: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    loop: false,
    containScroll: "trimSnaps",
  });
  const [selected, setSelected] = useState(0);
  const tiltRef = useRef<HTMLDivElement>(null);

  // slide order: real photo first, the 3D model directly BESIDE it (one swipe
  // away — it peeks at the card edge next to the photo), then any alternate
  // photograph as a bonus view after the 3D
  const slides = useMemo(() => {
    const s: { kind: "photo" | "3d"; src?: string; label: string; caption: string }[] = [
      {
        kind: "photo",
        src: product.image,
        label: "Photo",
        caption: "What you receive",
      },
    ];
    if (capable) {
      s.push({ kind: "3d", label: "3D", caption: "Interactive 3D model" });
    }
    if (product.imageAlt) {
      s.push({
        kind: "photo",
        src: product.imageAlt,
        label: "Photo 2",
        caption: "Actual photograph — alternate view",
      });
    }
    return s;
  }, [product, capable]);

  const idx3d = slides.findIndex((s) => s.kind === "3d");
  const slideCount = slides.length;

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const raf = requestAnimationFrame(onSelect);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      cancelAnimationFrame(raf);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // subtle 2.5D tilt on the photo card (desktop pointer)
  const onTilt = (e: React.MouseEvent) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${px * 7}deg) rotateX(${-py * 5}deg)`;
  };
  const resetTilt = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  const show3d = idx3d >= 0 && (selected === idx3d || selected === idx3d - 1);

  const cardShell = useMemo(
    () =>
      cn(
        "group/card relative h-full overflow-hidden rounded-[26px] border border-white/12",
        "bg-gradient-to-b from-white/[0.09] via-white/[0.04] to-white/[0.01]",
        "shadow-[0_30px_80px_-24px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12)]",
        "backdrop-blur-md transition-shadow duration-500",
        show3d && "shadow-[0_30px_90px_-20px_rgba(24,183,122,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]"
      ),
    [show3d]
  );

  return (
    <div className={cn("relative flex touch-pan-y select-none flex-col", className)}>
      {/* accent halo behind the whole stage */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-60"
        style={{ background: `radial-gradient(circle, ${product.accent}26, transparent 70%)` }}
      />

      <div ref={emblaRef} className="relative min-h-0 flex-1 overflow-hidden">
        <div className="flex h-full items-stretch cursor-grab active:cursor-grabbing">
          {slides.map((slide, i) => (
            <div key={i} className="relative min-w-0 flex-[0_0_84%] sm:flex-[0_0_80%]" aria-hidden={i !== selected}>
              <div className={cardShell}>
                {/* badge — only legible on the focused card */}
                <div
                  className={cn(
                    "absolute left-3.5 top-3.5 z-10 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 backdrop-blur-md transition-opacity duration-300",
                    i === selected ? "opacity-100" : "opacity-0"
                  )}
                >
                  {slide.kind === "3d" ? (
                    <Sparkles className="h-3 w-3 text-primary" aria-hidden />
                  ) : (
                    <Camera className="h-3 w-3 text-primary" aria-hidden />
                  )}
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/90">
                    {slide.kind === "3d" ? "3D Model" : "Real Product"}
                  </span>
                </div>

                {slide.kind === "photo" ? (
                  /* photograph on the card */
                  <div className="absolute inset-0 p-6 pt-8 sm:p-10 sm:pt-12" onMouseMove={onTilt} onMouseLeave={resetTilt}>
                    {/* soft studio light inside the card lifts the cutout photo
                        off the dark glass so the product reads clearly */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-6 bottom-8 top-10 rounded-2xl opacity-70"
                      style={{
                        background: `radial-gradient(ellipse 62% 55% at 50% 42%, ${product.accent}1f, rgba(255,255,255,0.05) 45%, transparent 72%)`,
                      }}
                    />
                    <div
                      ref={i === selected ? tiltRef : undefined}
                      className="relative h-full w-full transition-transform duration-300 ease-out"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <motion.div
                        className="relative h-full w-full"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <PImg
                          src={slide.src ?? product.image}
                          alt={`${product.name} — real product photograph`}
                          sizes="(max-width: 1024px) 90vw, 560px"
                          priority={i === 0}
                          className="object-contain drop-shadow-[0_36px_48px_rgba(0,0,0,0.62)]"
                        />
                      </motion.div>
                    </div>
                  </div>
                ) : (
                  /* 3D model on the card — mounted whenever at/near this slide;
                     it renders live so the card peeking beside the photo shows
                     the real model, and the external pause (modal open) still
                     freezes the loop */
                  <div className="absolute inset-0">
                    {show3d &&
                      (variant === "hero" ? (
                        <HeroScene
                          product={product}
                          className="absolute inset-0"
                          scale={0.94}
                          paused={paused}
                        />
                      ) : (
                        <ViewerScene product={product} className="absolute inset-0" />
                      ))}
                  </div>
                )}

                {/* caption strip */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 border-t border-white/8 bg-black/25 px-4 py-2.5 backdrop-blur-md",
                    slide.kind === "3d" && "pointer-events-none"
                  )}
                >
                  <span className="truncate text-[0.62rem] font-medium text-white/80">
                    {slide.kind === "3d" ? "Interactive 3D" : product.name.split("—")[0].trim()}
                  </span>
                  <span className="shrink-0 text-[0.62rem] text-white/55">{slide.caption}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- controls ---------------- */}
      <div className="mt-3 flex items-center justify-center gap-2">
        <button
          onClick={() => emblaApi?.scrollPrev()}
          disabled={selected === 0}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-muted-foreground backdrop-blur-md transition-all hover:bg-white/10 hover:text-foreground disabled:opacity-25"
          aria-label="Previous view"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          role="group"
          aria-label="Product view: real photo or 3D model"
          className="flex items-center gap-1 rounded-full border border-white/12 bg-black/35 p-1.5 backdrop-blur-md"
        >
          {slides.map((s, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-pressed={selected === i}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] transition-all",
                selected === i
                  ? "bg-white/15 text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"
                  : "text-muted-foreground/70 hover:text-foreground"
              )}
            >
              {s.kind === "3d" ? (
                <Sparkles className="h-3 w-3 text-primary" aria-hidden />
              ) : (
                <Camera className="h-3 w-3 text-primary" aria-hidden />
              )}
              {s.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => emblaApi?.scrollNext()}
          disabled={selected === slideCount - 1}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-muted-foreground backdrop-blur-md transition-all hover:bg-white/10 hover:text-foreground disabled:opacity-25"
          aria-label="Next view"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2 text-center text-[0.62rem] text-muted-foreground/70" aria-hidden>
        {idx3d >= 0
          ? selected === idx3d
            ? "Swipe back for the real photo"
            : "Swipe / drag to see the 3D model"
          : "Actual product photograph"}
      </p>
    </div>
  );
}

export default ProductStage;
