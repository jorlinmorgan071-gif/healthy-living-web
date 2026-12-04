"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { PublicSettings } from "@/types";
import { buildOrderUrl } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";

export function ContactSection({ settings }: { settings: PublicSettings }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [sent, setSent] = useState(false);

  const send = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not send your message");
      return data;
    },
    onSuccess: () => {
      setSent(true);
      setForm({ name: "", contact: "", message: "" });
      toast({ title: "Message sent", description: "We'll get back to you shortly." });
    },
    onError: (e: Error) => toast({ title: "Could not send", description: e.message, variant: "destructive" }),
  });

  const whatsappUrl = settings.whatsappNumber
    ? buildOrderUrl(settings.whatsappNumber, "Hello Healthy Living! I have a question.")
    : null;

  const valid = form.name.trim().length >= 2 && form.contact.trim().length >= 5 && form.message.trim().length >= 5;

  return (
    <section id="contact" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <p className="eyebrow">Contact Us</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4.4vw,3rem)] font-extrabold leading-[1.08]">
              Talk to a <span className="text-gradient">human</span>
            </h2>
            <p className="mt-5 max-w-md text-balance text-sm leading-relaxed text-muted-foreground">
              Questions about a product, an order or delivery? We answer personally — no bots,
              no queues.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`mailto:${settings.storeEmail}`}
                className="group flex items-center gap-4 rounded-2xl glass p-4 transition-all hover:bg-white/10"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 border border-primary/30 text-primary">
                  <Mail className="h-4.5 w-4.5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">Email</span>
                  <span className="block text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {settings.storeEmail}
                  </span>
                </span>
              </a>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl glass p-4 transition-all hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">WhatsApp</span>
                    <span className="block text-sm font-semibold text-foreground group-hover:text-emerald-400 transition-colors">
                      Chat with us now
                    </span>
                  </span>
                </a>
              ) : (
                <div className="flex items-center gap-4 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-muted-foreground">
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">WhatsApp</span>
                    <span className="block text-sm text-muted-foreground">
                      Number not configured yet — configurable in the owner dashboard
                    </span>
                  </span>
                </div>
              )}

              <div className="flex items-center gap-4 rounded-2xl glass p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-muted-foreground">
                  <MapPin className="h-4.5 w-4.5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">Location</span>
                  <span className="block text-sm font-semibold text-foreground">{settings.storeLocation}</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl glass-deep p-6 sm:p-8"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-4 py-12 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 border border-primary/40">
                  <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden />
                </div>
                <p className="font-display text-lg font-bold">Message sent</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Thank you — we&apos;ll reply as soon as we can.
                </p>
                <Button variant="outline" onClick={() => setSent(false)} className="rounded-xl border-white/15 bg-white/5">
                  Send another
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (valid) send.mutate();
                }}
                className="flex flex-col gap-4"
              >
                <div>
                  <Label htmlFor="ct-name" className="text-xs text-muted-foreground">Your name</Label>
                  <Input
                    id="ct-name"
                    required
                    minLength={2}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="mt-1.5 rounded-xl border-white/10 bg-white/5"
                    autoComplete="name"
                  />
                </div>
                <div>
                  <Label htmlFor="ct-contact" className="text-xs text-muted-foreground">Phone or email</Label>
                  <Input
                    id="ct-contact"
                    required
                    minLength={5}
                    value={form.contact}
                    onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                    placeholder="07… or you@example.com"
                    className="mt-1.5 rounded-xl border-white/10 bg-white/5"
                  />
                </div>
                <div>
                  <Label htmlFor="ct-message" className="text-xs text-muted-foreground">Message</Label>
                  <Textarea
                    id="ct-message"
                    required
                    minLength={5}
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="How can we help?"
                    className="mt-1.5 resize-none rounded-xl border-white/10 bg-white/5"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={!valid || send.isPending}
                  size="lg"
                  className="h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold text-white hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
                >
                  {send.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" aria-hidden />
                      Send message
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
