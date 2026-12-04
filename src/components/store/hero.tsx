"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Sparkles, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProductSpec, PublicSettings } from "@/types";
import { use3DCapable } from "@/hooks/use-3d-capable";
import { useUI } from "@/stores/ui";
import { formatKSh } from "@/lib/whatsapp";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), {
  ssr: false,
  loading: () => null,
});

const HEADLINE_LINES = ["YOUR HEALTH.", "YOUR BEAUTY.", "YOUR LIVING."];

export function Hero({ flagship, settings }: { flagship: ProductSpec; settings: PublicSettings }) {
  const capable = use3DCapable();
  const modalOpen = useUI((s) => Boolean(s.modal));
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 700], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const yScene = useTransform(scrollY, [0, 700], [0, -80]);

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden flex items-center pt-20 pb-20 sm:pt-24 sm:pb-16">
      {/* Ambient background */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(24,183,122,0.16),transparent_65%)] animate-pulse-glow" />
        <div className="absolute -left-40 top-24 h-[50vmin] w-[50vmin] rounded-full bg-[radial-gradient(circle,rgba(55,229,161,0.08),transparent_70%)]" />
        <div className="absolute -right-40 bottom-10 h-[60vmin] w-[60vmin] rounded-full bg-[radial-gradient(circle,rgba(224,180,92,0.05),transparent_70%)]" />
        {/* faint grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-2">
        {/* Copy */}
        <motion.div style={{ y: yText, opacity }} className="order-2 text-center lg:order-1 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto lg:mx-0 mb-6 inline-flex items-center gap-2.5 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
            Premium everyday wellness · Made in Kenya
          </motion.div>

          <h1 className="font-display font-extrabold leading-[1.04] tracking-tight">
            {HEADLINE_LINES.map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 46, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.25 + i * 0.14, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`block text-[clamp(2.1rem,6.2vw,4.4rem)] ${i === 2 ? "text-gradient" : "text-foreground"}`}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mx-auto lg:mx-0 mt-5 max-w-md text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {settings.heroSub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 lg:justify-start"
          >
            <Button
              onClick={() => scrollTo("#collection")}
              size="lg"
              className="h-12 w-full sm:w-auto rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-8 text-[0.95rem] font-semibold text-white shadow-[0_10px_40px_-10px_rgba(24,183,122,0.7)] transition-all hover:shadow-[0_14px_50px_-8px_rgba(24,183,122,0.8)] hover:brightness-110 active:scale-[0.98]"
            >
              <Sparkles className="mr-2 h-4 w-4" aria-hidden />
              Explore Products
            </Button>
            <Button
              onClick={() => scrollTo("#shop")}
              size="lg"
              variant="outline"
              className="h-12 w-full sm:w-auto rounded-2xl border-white/15 bg-white/5 px-8 text-[0.95rem] font-semibold backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/25 active:scale-[0.98]"
            >
              <ShoppingBag className="mr-2 h-4 w-4" aria-hidden />
              Shop Now
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.9 }}
            className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground"
          >
            <span>
              From <span className="font-semibold text-foreground">{formatKSh(200)}</span>
            </span>
            <span aria-hidden className="h-4 w-px bg-white/15" />
            <span>
              {11} authentic products
            </span>
            <span aria-hidden className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="hidden sm:inline">Delivery across Kenya</span>
          </motion.div>
        </motion.div>

        {/* 3D flagship product */}
        <motion.div
          style={{ y: yScene, opacity }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 lg:order-2 h-[40svh] min-h-[300px] lg:h-[72svh] lg:min-h-[520px]"
        >
          {/* Halo behind product */}
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-60"
            style={{ background: `radial-gradient(circle, ${flagship.accent}26, transparent 70%)` }}
          />
          {capable ? (
            <HeroScene product={flagship} className="absolute inset-0" scale={1.06} paused={modalOpen} />
          ) : (
            // Graceful fallback: optimized image-based floating presentation
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={capable ? {} : { y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={flagship.image}
                alt={`${flagship.name} — Healthy Living`}
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 45vw"
                className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]"
              />
            </motion.div>
          )}

          {/* Floating price chip — desktop only (avoids overlap on small screens) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="absolute bottom-[18%] right-[5%] lg:right-[8%] hidden lg:block glass-deep rounded-2xl px-4 py-3 max-w-[210px]"
          >
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Featured</p>
            <p className="mt-1 font-display text-lg font-bold text-foreground">{formatKSh(flagship.price)}</p>
            <p className="text-xs text-muted-foreground truncate">{flagship.name.split("—")[0].trim()}</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo("#collection")}
        style={{ opacity }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Scroll to collection"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
