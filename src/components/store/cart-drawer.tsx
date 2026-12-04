"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, MessageCircle } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cartSubtotal, useCart } from "@/stores/cart";
import { useUI } from "@/stores/ui";
import type { PublicSettings } from "@/types";
import { formatKSh, buildWhatsAppOrderMessage, buildOrderUrl } from "@/lib/whatsapp";

export function CartDrawer({ settings }: { settings: PublicSettings }) {
  const ui = useUI();
  const open = ui.modal === "cart";
  const lines = useCart((s) => s.lines);
  const increment = useCart((s) => s.increment);
  const decrement = useCart((s) => s.decrement);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);

  const subtotal = cartSubtotal(lines);
  const delivery = lines.length ? settings.deliveryFee : 0;
  const total = subtotal + delivery;
  const count = lines.reduce((s, l) => s + l.quantity, 0);

  const whatsappOrderUrl = settings.whatsappNumber
    ? buildOrderUrl(
        settings.whatsappNumber,
        buildWhatsAppOrderMessage(lines, { deliveryFee: settings.deliveryFee })
      )
    : null;

  return (
    <Sheet open={open} onOpenChange={(o) => !o && ui.closeModal()}>
      <SheetContent className="flex w-full flex-col border-white/10 bg-[#0b0f16]/95 backdrop-blur-2xl sm:max-w-md p-0">
        <SheetHeader className="px-5 pb-3 pt-5 border-b border-white/10">
          <SheetTitle className="flex items-center gap-2.5 font-display text-lg font-bold">
            <ShoppingBag className="h-5 w-5 text-primary" aria-hidden />
            Your Cart
            {count > 0 && (
              <span className="rounded-full bg-primary/20 border border-primary/40 px-2.5 py-0.5 text-xs font-bold text-primary">
                {count}
              </span>
            )}
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            {settings.deliveryNote} Delivery {formatKSh(settings.deliveryFee)}.
          </SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full glass">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" aria-hidden />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-foreground">Your cart is empty</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Discover everyday essentials crafted to nourish, protect and enhance your lifestyle.
              </p>
            </div>
            <Button
              onClick={() => {
                ui.closeModal();
                document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-xl bg-primary font-semibold text-primary-foreground hover:bg-emerald-500"
            >
              Browse Products
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
              <AnimatePresence initial={false}>
                {lines.map((line) => (
                  <motion.div
                    key={line.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-3 flex gap-3.5 rounded-2xl glass p-3"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-white/[0.04]">
                      <Image
                        src={line.image}
                        alt={line.name}
                        fill
                        sizes="80px"
                        className="object-contain"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold leading-snug text-foreground">
                            {line.name}
                          </p>
                          <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
                            {line.variant ?? line.size ?? ""}
                          </p>
                        </div>
                        <button
                          onClick={() => remove(line.slug)}
                          className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-red-500/15 hover:text-red-400"
                          aria-label={`Remove ${line.name} from cart`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-lg bg-white/5 p-0.5">
                          <button
                            onClick={() => decrement(line.slug)}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-white/10 hover:text-foreground"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">{line.quantity}</span>
                          <button
                            onClick={() => increment(line.slug)}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-white/10 hover:text-foreground"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-foreground">
                          {formatKSh(line.price * line.quantity)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <button
                onClick={clear}
                className="mt-1 w-full rounded-xl py-2 text-xs text-muted-foreground transition-colors hover:text-red-400"
              >
                Clear cart
              </button>
            </div>

            <div className="border-t border-white/10 bg-black/20 px-5 py-4 backdrop-blur-xl">
              <div className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatKSh(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span>{formatKSh(delivery)}</span>
                </div>
                <Separator className="my-1.5 bg-white/10" />
                <div className="flex justify-between font-display text-base font-bold text-foreground">
                  <span>Total</span>
                  <span>{formatKSh(total)}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <Button
                  onClick={() => ui.openCheckout()}
                  size="lg"
                  className="h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-[0_10px_36px_-10px_rgba(24,183,122,0.75)] hover:brightness-110 active:scale-[0.98]"
                >
                  Secure Checkout
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </Button>
                {whatsappOrderUrl ? (
                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="h-11 rounded-2xl border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                  >
                    <a href={whatsappOrderUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-4 w-4" aria-hidden />
                      Order via WhatsApp
                    </a>
                  </Button>
                ) : (
                  <p className="text-center text-[0.68rem] text-muted-foreground/70">
                    WhatsApp ordering will appear once the store number is configured.
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
