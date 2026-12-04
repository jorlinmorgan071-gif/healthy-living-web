"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProductSpec } from "@/types";
import { CATEGORY_LABEL } from "@/types";
import { formatKSh } from "@/lib/whatsapp";
import { useUI } from "@/stores/ui";
import { cn } from "@/lib/utils";

interface Concept {
  key: string;
  eyebrow: string;
  headline: string;
  ambience: React.ReactNode;
  imageEffect?: "float" | "rotate" | "spin";
  lightClass?: string;
}

/* ---------- Ambient concept art (lightweight, GPU-friendly) ---------- */

function VanillaAmbience() {
  const petals = Array.from({ length: 10 }, (_, i) => ({
    left: `${(i * 83) % 100}%`,
    top: `${(i * 37 + 15) % 90}%`,
    delay: (i % 5) * 0.9,
    size: 14 + ((i * 7) % 20),
    rotate: (i * 67) % 360,
  }));
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(224,180,92,0.14),transparent_70%)]" />
      {petals.map((p, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute text-amber-200/40"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, rotate: p.rotate }}
          animate={{ y: [0, -18, 0], opacity: [0.3, 0.75, 0.3] }}
          transition={{ duration: 6 + (i % 4), repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          fill="currentColor"
        >
          <path d="M12 2C9 7 4 9 4 14a8 8 0 0016 0c0-5-5-7-8-12z" />
        </motion.svg>
      ))}
    </div>
  );
}

function SunAmbience() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {/* rotating sun rays */}
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[120%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-40"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(232,105,26,0.16) 12deg, transparent 24deg, transparent 40deg, rgba(224,180,92,0.12) 52deg, transparent 64deg, transparent 90deg, rgba(232,105,26,0.16) 102deg, transparent 114deg, transparent 140deg, rgba(224,180,92,0.12) 152deg, transparent 164deg, transparent 190deg, rgba(232,105,26,0.16) 202deg, transparent 214deg, transparent 240deg, rgba(224,180,92,0.12) 252deg, transparent 264deg, transparent 290deg, rgba(232,105,26,0.16) 302deg, transparent 314deg, transparent 340deg, rgba(224,180,92,0.12) 352deg, transparent 360deg)",
          maskImage: "radial-gradient(circle, black 0%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 72%)",
        }}
      />
      <div className="absolute left-1/2 top-1/2 h-[46vmin] w-[46vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,134,26,0.22),rgba(232,134,26,0.04)_55%,transparent_70%)] animate-pulse-glow" />
      {/* protective shield rings */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-300/25"
        style={{ width: "58vmin", height: "58vmin" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute inset-[-14px] rounded-full border border-dashed border-amber-300/20" />
      </motion.div>
    </div>
  );
}

function OilAmbience() {
  const blobs = [
    { c: "rgba(176,68,154,0.22)", s: "34vmin", x: "8%", y: "12%", d: 9 },
    { c: "rgba(55,229,161,0.15)", s: "26vmin", x: "62%", y: "55%", d: 11 },
    { c: "rgba(232,134,26,0.10)", s: "18vmin", x: "30%", y: "70%", d: 8 },
  ];
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{ background: b.c, width: b.s, height: b.s, left: b.x, top: b.y }}
          animate={{ y: [0, -30, 0], x: [0, 16, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {/* glossy streak */}
      <motion.div
        className="absolute inset-y-0 w-40 bg-gradient-to-b from-transparent via-white/8 to-transparent -skew-x-12"
        animate={{ x: ["-10%", "110%"] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
      />
    </div>
  );
}

function ShampooAmbience() {
  const drops = Array.from({ length: 9 }, (_, i) => ({
    left: `${8 + ((i * 97) % 84)}%`,
    delay: (i % 6) * 0.7,
    dur: 3.4 + (i % 3) * 0.8,
  }));
  const leaves = [
    { x: "4%", y: "18%", r: -24, s: 46 },
    { x: "78%", y: "12%", r: 18, s: 56 },
    { x: "68%", y: "74%", r: 42, s: 40 },
  ];
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_55%_40%,rgba(58,138,28,0.16),transparent_70%)]" />
      {leaves.map((l, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 48 48"
          className="absolute text-emerald-400/25"
          style={{ left: l.x, top: l.y, width: l.s, height: l.s, rotate: l.r }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M38 4C20 6 8 18 6 38c20-2 32-14 34-34z M10 38C18 30 26 22 34 12"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
          />
        </motion.svg>
      ))}
      {drops.map((d, i) => (
        <span
          key={i}
          className="absolute top-[18%] h-2.5 w-2.5 rounded-full bg-sky-300/50 shadow-[0_0_12px_rgba(125,211,252,0.8)]"
          style={{ left: d.left, animation: `drop-fall ${d.dur}s ease-in ${d.delay}s infinite` }}
        />
      ))}
    </div>
  );
}

function LipsAmbience({ accent = "#37E5A1" }: { accent?: string }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {/* spotlight cone */}
      <div className="absolute left-1/2 top-0 h-full w-[42%] -translate-x-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_75%)] [clip-path:polygon(38%_0,62%_0,100%_100%,0_100%)]" />
      {/* orbiting dots */}
      {Array.from({ length: 14 }).map((_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        const rx = "38vmin";
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full"
            style={{
              background: i % 2 ? accent : "#ffffff",
              opacity: 0.5,
              marginLeft: -3,
              marginTop: -3,
            }}
            animate={{
              x: [Math.cos(angle) * 240, Math.cos(angle + Math.PI * 2) * 240],
              y: [Math.sin(angle) * 150, Math.sin(angle + Math.PI * 2) * 150],
            }}
            transition={{ duration: 14 + (i % 5), repeat: Infinity, ease: "linear" }}
            data-orbit={rx}
          />
        );
      })}
    </div>
  );
}

function PadsAmbience() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(79,124,220,0.13),transparent_70%)]" />
      {Array.from({ length: 12 }, (_, i) => ({
        left: `${(i * 89) % 96}%`,
        top: `${(i * 53 + 10) % 88}%`,
        s: 4 + (i % 4) * 3,
        d: (i % 6) * 0.8,
      })).map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-sky-200/30"
          style={{ left: p.left, top: p.top, width: p.s, height: p.s }}
          animate={{ y: [0, -14, 0], opacity: [0.25, 0.6, 0.25] }}
          transition={{ duration: 5 + (i % 4), repeat: Infinity, delay: p.d, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ---------- Panel ---------- */

function ShowcasePanel({
  product,
  concept,
  index,
}: {
  product: ProductSpec;
  concept: Concept;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const cardY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.9, 0.2]);
  const reversed = index % 2 === 1;
  const openProduct = useUI((s) => s.openProduct);

  return (
    <div
      ref={ref}
      id={concept.key}
      className="relative flex min-h-[92svh] items-center overflow-hidden py-16 sm:py-20"
    >
      {concept.ambience}
      {/* accent glow following scroll */}
      <motion.div
        aria-hidden
        style={{ opacity: glowOpacity }}
        className="absolute inset-0"
      >
        <div
          className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${product.accent}1A, transparent 68%)` }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Product visual */}
        <motion.div
          style={{ y: imageY }}
          className={cn(
            "relative order-1 h-[52svh] min-h-[360px]",
            reversed && "lg:order-2"
          )}
        >
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={
              concept.imageEffect === "float" || !concept.imageEffect
                ? { y: [0, -16, 0] }
                : concept.imageEffect === "spin"
                ? { rotateY: [0, 360] }
                : { rotate: [-2.5, 2.5, -2.5] }
            }
            transition={{
              duration: concept.imageEffect === "spin" ? 16 : 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ perspective: 1200, transformStyle: "preserve-3d" }}
          >
            <Image
              src={product.image}
              alt={`${product.name} — Healthy Living`}
              fill
              sizes="(max-width: 1024px) 80vw, 42vw"
              className={cn(
                "object-contain drop-shadow-[0_50px_60px_rgba(0,0,0,0.65)]",
                concept.imageEffect === "spin" && "drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
              )}
              style={
                concept.imageEffect === "spin"
                  ? { filter: `drop-shadow(0 30px 50px ${product.accent}44)` }
                  : undefined
              }
            />
          </motion.div>
          {/* reflection */}
          <div
            aria-hidden
            className="absolute inset-x-[18%] bottom-[-6%] h-10 rounded-[100%] bg-black/60 blur-xl"
          />
        </motion.div>

        {/* Copy card */}
        <motion.div style={{ y: cardY }} className={cn("order-2", reversed && "lg:order-1")}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="eyebrow"
          >
            {concept.eyebrow}
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-display text-[clamp(1.7rem,4vw,2.9rem)] font-bold leading-[1.05] text-foreground"
          >
            {concept.headline}
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.12, duration: 0.7 }}
            className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-muted-foreground"
          >
            <p className="text-balance">{product.description}</p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 grid gap-2.5"
          >
            {product.specs.slice(1, 5).map((spec) => (
              <li key={spec} className="flex items-start gap-3 text-sm text-foreground/85">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                <span className="text-balance">{spec}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.28, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button
              onClick={() => openProduct(product)}
              size="lg"
              className="h-12 rounded-2xl bg-white/10 border border-white/15 px-7 font-semibold backdrop-blur-md transition-all hover:bg-white/15 hover:border-white/25 active:scale-[0.98]"
              style={{ boxShadow: `0 8px 32px -12px ${product.accent}66` }}
            >
              View in 3D
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Button>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold text-foreground">
                {formatKSh(product.price)}
              </span>
              <span className="text-xs text-muted-foreground">
                {product.size ? `${product.size} · ` : ""}
                {CATEGORY_LABEL[product.category]}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */

export function Showcase({ products }: { products: ProductSpec[] }) {
  const bySlug = (slug: string) => products.find((p) => p.slug === slug);
  const shea = bySlug("shea-butter-vanilla");
  const sunscreen = bySlug("sunscreen");
  const oil = bySlug("baby-oil");
  const shampoo = bySlug("shampoo-2in1");
  const lipsMint = bySlug("lip-balm-mint");
  const lipsVanilla = bySlug("lip-balm-vanilla");

  if (!shea) return null;

  const concepts: { product: ProductSpec; concept: Concept }[] = [
    shea && {
      product: shea,
      concept: {
        key: "shea",
        eyebrow: "Body Care · Shea Collection",
        headline: "Deep nourishment,\nwrapped in vanilla.",
        ambience: <VanillaAmbience />,
        imageEffect: "float",
      } satisfies Concept,
    },
    sunscreen && {
      product: sunscreen,
      concept: {
        key: "sun",
        eyebrow: "Sun Protection · SPF 50",
        headline: "A shield of light,\nfor every day.",
        ambience: <SunAmbience />,
        imageEffect: "float",
      } satisfies Concept,
    },
    oil && {
      product: oil,
      concept: {
        key: "oil",
        eyebrow: "Body Care · Gentle Ritual",
        headline: "Liquid softness,\nfor babies & grown-ups.",
        ambience: <OilAmbience />,
        imageEffect: "float",
      } satisfies Concept,
    },
    shampoo && {
      product: shampoo,
      concept: {
        key: "shampoo",
        eyebrow: "Hair Care · 2-in-1",
        headline: "Fresh aloe care,\nin a single wash.",
        ambience: <ShampooAmbience />,
        imageEffect: "float",
      } satisfies Concept,
    },
    lipsMint &&
      lipsVanilla && {
        product: lipsVanilla,
        concept: {
          key: "lips",
          eyebrow: "Lip Care · Fresh Lips",
          headline: "Small rituals,\nsoft lips.",
          ambience: <LipsAmbience accent="#2A35A8" />,
          imageEffect: "spin",
        } satisfies Concept,
      },
  ].filter(Boolean) as { product: ProductSpec; concept: Concept }[];

  return (
    <section id="collection" className="relative py-10 sm:py-16">
      {/* section heading */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8 text-center"
        >
          <p className="eyebrow">The Collection</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-tight">
            Advertised like <span className="text-gradient">art</span>.
            <br />
            Priced like everyday.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            Scroll through our signature products — each one presented the way it deserves.
          </p>
        </motion.div>
      </div>

      {concepts.map(({ product, concept }, i) => (
        <ShowcasePanel key={concept.key} product={product} concept={concept} index={i} />
      ))}
    </section>
  );
}
