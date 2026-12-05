"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Plus, Quote, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProductSpec, PublicSettings } from "@/types";
import { buildOrderUrl } from "@/lib/whatsapp";
import { PImg } from "./p-img";

/* ---------------- Our Story ---------------- */

export function Story({ flagship }: { flagship: ProductSpec | null }) {
  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      <div
        aria-hidden
        className="absolute left-0 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/3 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(24,183,122,0.08),transparent_65%)]"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div
            aria-hidden
            className="absolute inset-x-[15%] bottom-[8%] h-14 rounded-[100%] bg-black/70 blur-2xl"
          />
          <motion.div
            className="absolute inset-0"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            {flagship ? (
              <PImg
                src={flagship.imageAlt ?? flagship.image}
                alt="Healthy Living — Shea Butter Body Cream, Vanilla"
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.65)]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-[1.5rem] border border-dashed border-white/10 text-sm text-muted-foreground">
                Product photography coming soon
              </div>
            )}
          </motion.div>
          <div
            aria-hidden
            className="absolute right-[6%] top-[10%] h-24 w-24 rounded-full border border-primary/20"
            style={{ animation: "spin-slow 30s linear infinite" }}
          >
            <span className="absolute inset-[-10px] rounded-full border border-dashed border-primary/15" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4.4vw,3rem)] font-extrabold leading-[1.08]">
            Born in Nairobi.
            <br />
            <span className="text-gradient">Built for everyday life.</span>
          </h2>
          <div className="mt-6 max-w-lg space-y-4 text-[0.95rem] leading-relaxed text-muted-foreground">
            <p>
              Healthy Living began with a conviction that personal care in Kenya deserves the same
              care and craft as anywhere in the world — honest formulas, honest labels, honest
              prices.
            </p>
            <p>
              Today the collection spans body, hair, lip, sun and hygiene care, each pack carrying
              the brand&apos;s promise: <em className="text-foreground">Your health is your wealth</em>.
              We present every product exactly as it is, because trust is the first ingredient.
            </p>
            <p className="text-xs italic text-muted-foreground/70">
              Our full brand story is being written alongside our customers — more to come.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <span className="flex items-center gap-1 text-amber-300" aria-label="Kenyan made">
              <Star className="h-4 w-4 fill-current" aria-hidden />
              <span className="text-xs font-semibold text-foreground">Made in Kenya</span>
            </span>
            <span aria-hidden className="h-4 w-px bg-white/15" />
            <span className="text-xs text-muted-foreground">Healthy Living Awareness · Nairobi</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials (placeholder-safe: no fabricated reviews) ---------------- */

export function Testimonials({ settings }: { settings: PublicSettings }) {
  const whatsappUrl = settings.whatsappNumber
    ? buildOrderUrl(settings.whatsappNumber, "Hello Healthy Living! I'd love to share my experience with your products.")
    : null;

  return (
    <section id="testimonials" className="relative py-14 sm:py-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="text-center"
        >
          <p className="eyebrow">Customer Voices</p>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-extrabold">
            Real stories, <span className="text-gradient">not decorations</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-sm leading-relaxed text-muted-foreground">
            We don&apos;t write fake reviews. This space is reserved for genuine feedback from
            people who use Healthy Living every day.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.08 * i }}
              className="relative rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-6"
            >
              <Quote className="h-5 w-5 text-primary/50" aria-hidden />
              <div className="mt-4 flex flex-col gap-2.5">
                <div className="h-3 w-4/5 rounded-full bg-white/10" />
                <div className="h-3 w-full rounded-full bg-white/[0.07]" />
                <div className="h-3 w-3/5 rounded-full bg-white/[0.05]" />
              </div>
              <p className="mt-6 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground/60">
                Awaiting a real customer story
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          {whatsappUrl ? (
            <Button asChild variant="outline" className="rounded-xl border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" aria-hidden />
                Share your experience on WhatsApp
              </a>
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground/70">
              <Sparkles className="mr-1.5 inline h-3.5 w-3.5" aria-hidden />
              Bought something you love? Tell us — your words could feature here.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

const FAQS = [
  {
    q: "How do I place an order?",
    a: "Add products to your cart, then check out with your delivery details. You can pay with M-Pesa or Cash on Delivery. You'll receive an order reference immediately — and you can also send your order straight to us on WhatsApp.",
  },
  {
    q: "Where do you deliver?",
    a: "We deliver across Kenya. Delivery is a flat courier fee shown at checkout, and you can add instructions to help the courier find you.",
  },
  {
    q: "How does M-Pesa payment work?",
    a: "When M-Pesa is fully configured on our server, you'll receive an STK push prompt on your phone — enter your PIN and we confirm payment automatically. Payment is only marked as successful after verified confirmation, never before.",
  },
  {
    q: "Can I order without paying online?",
    a: "Yes. Choose Cash on Delivery at checkout, or place your whole order through WhatsApp and pay on delivery.",
  },
  {
    q: "Are the product details on this site real?",
    a: "Yes. Every photograph, ingredient claim and price is taken from the actual Healthy Living packaging. We deliberately don't invent benefits or certifications — what's printed on the pack is what we tell you.",
  },
  {
    q: "What if something is wrong with my order?",
    a: "Reach out through the Contact section or WhatsApp with your order reference and we'll make it right.",
  },
];

function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-3">
      {FAQS.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={`rounded-2xl border px-5 transition-colors ${
              isOpen ? "border-primary/30 bg-primary/[0.06]" : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              className="flex w-full items-center justify-between gap-4 py-4 text-left text-[0.95rem] font-semibold text-foreground"
            >
              {faq.q}
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.25 }}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/30 text-primary"
                aria-hidden
              >
                <Plus className="h-3.5 w-3.5" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative py-14 sm:py-20 scroll-mt-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="text-center"
        >
          <p className="eyebrow">Good to know</p>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-extrabold">
            Frequently asked <span className="text-gradient">questions</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="mt-10"
        >
          <FaqList />
        </motion.div>
      </div>
    </section>
  );
}
