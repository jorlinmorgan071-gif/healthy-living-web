"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, HeartHandshake, ShieldCheck, Leaf, Sun, Droplets, Sparkle } from "lucide-react";
import type { ProductSpec } from "@/types";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Genuine products",
    body: "Every photo, spec and price on this site comes straight from the real Healthy Living packaging — never invented, never exaggerated.",
  },
  {
    icon: HeartHandshake,
    title: "Everyday wellness",
    body: "From babies to grown-ups: body creams, oils, hair care, lip care and hygiene essentials made for daily rituals.",
  },
  {
    icon: Leaf,
    title: "Nature-forward formulas",
    body: "Shea butter, aloe vera, almond oil, mint and rosemary — the ingredients printed on the packs are the story we tell.",
  },
  {
    icon: Sparkle,
    title: "Care in every step",
    body: "Careful packaging, clear communication and delivery across Kenya — your order is handled like it matters, because it does.",
  },
];

export function BrandIntro({ products }: { products: ProductSpec[] }) {
  const categories = new Set(products.map((p) => p.category)).size;

  return (
    <section id="about" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">The Brand</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4.6vw,3.2rem)] font-extrabold leading-[1.08]">
              Quality you can <span className="text-gradient">read on the pack</span> —
              <br />
              and feel on your skin.
            </h2>
            <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground">
              Healthy Living is a Kenyan wellness and personal care brand built on a simple belief:
              <span className="text-foreground"> your health is your wealth</span>. Every product in our
              collection — from shea butter creams to SPF 50 sunscreen — is presented exactly as it
              is, with the real printed claims from the actual packaging.
            </p>

            {/* animated stats — only verifiable numbers */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { label: "Products in the shop", to: products.length, suffix: "" },
                { label: "Care categories", to: categories, suffix: "" },
                { label: "Made in", to: 100, suffix: "% KE", custom: "Kenya" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="rounded-2xl glass p-4 sm:p-5 text-center"
                >
                  <p className="font-display text-3xl font-extrabold text-gradient sm:text-4xl">
                    <Counter to={stat.to} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                    {stat.custom ? ` ${stat.custom}` : ""}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* pillar cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30, rotate: i % 2 ? 1.5 : -1.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.1 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl glass-deep p-5 transition-shadow duration-500 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 border border-primary/30 text-primary transition-transform duration-300 group-hover:scale-110">
                  <pillar.icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-[0.95rem] font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{pillar.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why choose ---------------- */

const WHY = [
  { icon: Sun, title: "Sun-safe by design", text: "Broad-spectrum SPF 50 that blends seamlessly — no white cast, no greasiness." },
  { icon: Droplets, title: "Deep moisture rituals", text: "Shea butter creams and nourishing oils for face, hands, body — even beards." },
  { icon: Leaf, title: "Gentle for the whole family", text: "Hypoallergenic baby oil, 2-in-1 aloe shampoo and everyday lip care." },
  { icon: Sparkles, title: "Hygiene with freedom", text: "Breathable cotton pads with active oxygen, negative ion and Far-IR layers." },
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-14 sm:py-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="text-center"
        >
          <p className="eyebrow">Why Healthy Living</p>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-extrabold">
            The everyday, <span className="text-gradient">elevated</span>
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.08 * i, duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl glass p-6"
            >
              <div
                aria-hidden
                className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl"
              />
              <item.icon className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-4 font-display text-base font-bold">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
