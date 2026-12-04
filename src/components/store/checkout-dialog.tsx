"use client";

import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  Banknote,
  CheckCircle2,
  Copy,
  Loader2,
  MapPin,
  MessageCircle,
  ShieldAlert,
  Smartphone,
  UserRound,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cartSubtotal, useCart } from "@/stores/cart";
import { useUI } from "@/stores/ui";
import type { CheckoutPayload, OrderResult, ProductSpec, PublicSettings } from "@/types";
import { formatKSh } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type Step = "details" | "payment" | "confirming" | "done";

export function CheckoutDialog({
  settings,
  products,
}: {
  settings: PublicSettings;
  products: ProductSpec[];
}) {
  const ui = useUI();
  const open = ui.modal === "checkout";
  const lines = useCart((s) => s.lines);
  const clearCart = useCart((s) => s.clear);
  const { toast } = useToast();

  const [step, setStep] = useState<Step>("details");
  const [order, setOrder] = useState<OrderResult | null>(null);
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    location: "",
    instructions: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paymentMethod, setPaymentMethod] = useState<"mpesa" | "cod">(
    settings.allowMpesa ? "mpesa" : "cod"
  );

  const subtotal = cartSubtotal(lines);
  const delivery = lines.length ? settings.deliveryFee : 0;
  const total = subtotal + delivery;

  const productBySlug = useMemo(() => new Map(products.map((p) => [p.slug, p])), [products]);

  const placeOrder = useMutation({
    mutationFn: async (): Promise<OrderResult> => {
      const payload: CheckoutPayload = {
        customerName: form.customerName,
        phone: form.phone,
        email: form.email || undefined,
        location: form.location,
        instructions: form.instructions || undefined,
        paymentMethod,
        items: lines.map((l) => ({ slug: l.slug, quantity: l.quantity })),
      };
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not place your order");
      return data.order as OrderResult;
    },
    onSuccess: (result) => {
      setOrder(result);
      setStep("done");
      clearCart();
    },
    onError: (e: Error) => {
      setStep("payment");
      toast({ title: "Order failed", description: e.message, variant: "destructive" });
    },
  });

  const validateDetails = (): boolean => {
    const errs: Record<string, string> = {};
    if (form.customerName.trim().length < 2) errs.customerName = "Please enter your full name";
    const phoneClean = form.phone.replace(/[\s\-()]/g, "");
    if (!/^(?:\+?254|0)(?:7|1)\d{8}$/.test(phoneClean))
      errs.phone = "Enter a valid Kenyan number, e.g. 0712 345 678";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    if (form.location.trim().length < 3) errs.location = "Where should we deliver?";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const reset = () => {
    setStep("details");
    setOrder(null);
    setErrors({});
    placeOrder.reset();
  };

  const closeAll = () => {
    ui.closeModal();
    // give the close animation time before resetting state
    setTimeout(reset, 350);
  };

  if (lines.length === 0 && step !== "done") {
    return (
      <Dialog open={open} onOpenChange={(o) => !o && closeAll()}>
        <DialogContent className="max-w-sm rounded-3xl border-white/10 bg-[#0b0f16]/90 p-8 text-center backdrop-blur-2xl">
          <DialogTitle className="font-display text-lg font-bold">Your cart is empty</DialogTitle>
          <p className="mt-2 text-sm text-muted-foreground">Add a few essentials before checking out.</p>
          <Button onClick={closeAll} className="mt-5 rounded-xl bg-primary font-semibold">
            Continue shopping
          </Button>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && closeAll()}>
      <DialogContent
        className="max-h-[94svh] w-[min(96vw,640px)] sm:max-w-[min(96vw,640px)] overflow-y-auto rounded-3xl border-white/10 bg-[#0b0f16]/90 p-0 backdrop-blur-2xl gap-0"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">Checkout</DialogTitle>

        {/* progress header */}
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-4">
          {step === "done" ? (
            <div className="flex items-center gap-2.5">
              <BadgeCheck className="h-5 w-5 text-primary" aria-hidden />
              <span className="font-display font-bold">Order Confirmed</span>
            </div>
          ) : (
            <>
              {step === "payment" && (
                <button
                  onClick={() => setStep("details")}
                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
                  aria-label="Back to delivery details"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              <span className="font-display font-bold">
                {step === "details" ? "Delivery Details" : "Payment"}
              </span>
              <div className="ml-auto flex items-center gap-1.5" aria-hidden>
                <span className={cn("h-1.5 w-8 rounded-full", step === "details" ? "bg-primary" : "bg-primary/60")} />
                <span
                  className={cn(
                    "h-1.5 w-8 rounded-full transition-colors",
                    step === "details" ? "bg-white/15" : "bg-primary"
                  )}
                />
              </div>
            </>
          )}
        </div>

        {/* ---------- STEP: details ---------- */}
        {step === "details" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4 px-6 py-5"
          >
            <Field
              id="co-name"
              label="Full name"
              icon={<UserRound className="h-4 w-4" />}
              error={errors.customerName}
            >
              <Input
                id="co-name"
                value={form.customerName}
                onChange={(e) => setForm((f) => ({ ...f, customerName: e.target.value }))}
                placeholder="e.g. Amina Wanjiru"
                autoComplete="name"
                className="rounded-xl border-white/10 bg-white/5"
              />
            </Field>

            <Field id="co-phone" label="Phone number" icon={<Smartphone className="h-4 w-4" />} error={errors.phone}>
              <Input
                id="co-phone"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="0712 345 678"
                inputMode="tel"
                autoComplete="tel"
                className="rounded-xl border-white/10 bg-white/5"
              />
            </Field>

            <Field id="co-email" label="Email (optional)" icon={<span className="text-xs font-bold">@</span>}>
              <Input
                id="co-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                autoComplete="email"
                className="rounded-xl border-white/10 bg-white/5"
              />
            </Field>

            <Field id="co-location" label="Delivery location" icon={<MapPin className="h-4 w-4" />} error={errors.location}>
              <Input
                id="co-location"
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                placeholder="Estate, street, building, e.g. Kilimani, Nairobi"
                autoComplete="street-address"
                className="rounded-xl border-white/10 bg-white/5"
              />
            </Field>

            <Field id="co-instructions" label="Delivery instructions (optional)">
              <Textarea
                id="co-instructions"
                value={form.instructions}
                onChange={(e) => setForm((f) => ({ ...f, instructions: e.target.value }))}
                placeholder="Anything that helps the courier find you…"
                rows={2}
                className="rounded-xl border-white/10 bg-white/5 resize-none"
              />
            </Field>

            {/* summary */}
            <div className="rounded-2xl glass p-4">
              <p className="mb-2.5 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Order summary
              </p>
              <div className="max-h-36 space-y-2 overflow-y-auto pr-1">
                {lines.map((l) => {
                  const p = productBySlug.get(l.slug);
                  return (
                    <div key={l.slug} className="flex items-center gap-3">
                      <span className="relative h-10 w-9 shrink-0">
                        <Image src={l.image} alt="" fill sizes="44px" className="object-contain" />
                      </span>
                      <span className="flex-1 truncate text-xs text-foreground/85">{l.name}</span>
                      <span className="text-xs text-muted-foreground">×{l.quantity}</span>
                      <span className="text-xs font-semibold">{formatKSh(l.price * l.quantity)}</span>
                      {p && p.stock < l.quantity && (
                        <span className="text-[0.6rem] text-red-400">low stock</span>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 space-y-1 border-t border-white/10 pt-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatKSh(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span>{formatKSh(delivery)}</span>
                </div>
                <div className="flex justify-between pt-1 font-display text-base font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatKSh(total)}</span>
                </div>
              </div>
            </div>

            <Button
              onClick={() => validateDetails() && setStep("payment")}
              size="lg"
              className="h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-[0_10px_36px_-10px_rgba(24,183,122,0.75)] hover:brightness-110 active:scale-[0.98]"
            >
              Continue to Payment
            </Button>
          </motion.div>
        )}

        {/* ---------- STEP: payment ---------- */}
        {step === "payment" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4 px-6 py-5"
          >
            <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as "mpesa" | "cod")} className="gap-3">
              {settings.allowMpesa && (
                <label
                  className={cn(
                    "flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all",
                    paymentMethod === "mpesa"
                      ? "border-primary/50 bg-primary/10 shadow-[0_0_30px_-10px_rgba(24,183,122,0.5)]"
                      : "border-white/10 bg-white/5 hover:border-white/20"
                  )}
                >
                  <RadioGroupItem value="mpesa" id="pay-mpesa" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-semibold text-foreground">
                      <Smartphone className="h-4 w-4 text-primary" aria-hidden />
                      M-Pesa
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {settings.mpesaConfigured
                        ? `Pay ${formatKSh(total)} via STK Push to the till. You'll receive a prompt on ${form.phone.replace(/\d(?=\d{4})/g, "•")} — enter your M-Pesa PIN to confirm.`
                        : "Development/demo mode: Daraja credentials are not configured on this server, so live STK Push is unavailable. Your order will be recorded and the store will confirm payment manually."}
                    </p>
                    {!settings.mpesaConfigured && (
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 text-[0.65rem] font-medium text-amber-300">
                        <ShieldAlert className="h-3 w-3" aria-hidden />
                        Demo mode — payment will be confirmed by the store
                      </p>
                    )}
                  </div>
                </label>
              )}

              {settings.allowCod && (
                <label
                  className={cn(
                    "flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all",
                    paymentMethod === "cod"
                      ? "border-primary/50 bg-primary/10"
                      : "border-white/10 bg-white/5 hover:border-white/20"
                  )}
                >
                  <RadioGroupItem value="cod" id="pay-cod" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-semibold text-foreground">
                      <Banknote className="h-4 w-4 text-primary" aria-hidden />
                      Cash on Delivery
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Pay {formatKSh(total)} in cash when your order arrives at {form.location || "your address"}.
                    </p>
                  </div>
                </label>
              )}
            </RadioGroup>

            <div className="rounded-2xl glass p-4 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatKSh(subtotal)}</span>
              </div>
              <div className="mt-1 flex justify-between text-muted-foreground">
                <span>Delivery</span>
                <span>{formatKSh(delivery)}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-white/10 pt-2 font-display text-base font-bold">
                <span>Total</span>
                <span className="text-primary">{formatKSh(total)}</span>
              </div>
            </div>

            <Button
              onClick={() => {
                setStep("confirming");
                placeOrder.mutate();
              }}
              disabled={placeOrder.isPending}
              size="lg"
              className="h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-[0_10px_36px_-10px_rgba(24,183,122,0.75)] hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
            >
              {placeOrder.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                  Placing your order…
                </>
              ) : (
                <>
                  {paymentMethod === "mpesa" ? "Pay with M-Pesa" : "Place Order"} · {formatKSh(total)}
                </>
              )}
            </Button>
            <p className="text-center text-[0.65rem] leading-relaxed text-muted-foreground/70">
              By placing an order you agree to be contacted about this delivery. We never store card details.
            </p>
          </motion.div>
        )}

        {/* ---------- STEP: done ---------- */}
        {step === "done" && order && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col gap-5 px-6 py-6"
          >
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 border border-primary/40 shadow-[0_0_40px_-8px_rgba(24,183,122,0.7)]"
              >
                <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden />
              </motion.div>
              <h3 className="mt-4 font-display text-xl font-bold">Asante sana, {order.customerName.split(" ")[0]}!</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Your order has been received. Keep your reference for follow-ups:
              </p>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(order.orderNumber);
                  toast({ title: "Order reference copied" });
                }}
                className="mt-3 inline-flex items-center gap-2 rounded-xl glass px-4 py-2 font-mono text-lg font-bold tracking-wider text-primary transition-colors hover:bg-white/10"
                aria-label={`Copy order reference ${order.orderNumber}`}
              >
                {order.orderNumber}
                <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
              </button>
            </div>

            {/* payment status */}
            <div
              className={cn(
                "rounded-2xl border p-4 text-sm",
                order.paymentStatus === "paid"
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : order.paymentStatus === "processing"
                  ? "border-sky-400/30 bg-sky-400/10 text-sky-300"
                  : order.paymentStatus === "failed"
                  ? "border-red-400/30 bg-red-400/10 text-red-300"
                  : "border-amber-400/25 bg-amber-400/10 text-amber-300"
              )}
            >
              <p className="font-semibold">
                {order.paymentMethod === "mpesa" ? "M-Pesa payment" : "Cash on delivery"}
              </p>
              <p className="mt-1 text-xs leading-relaxed">
                {order.paymentStatus === "paid" && "Payment received — thank you!"}
                {order.paymentStatus === "processing" && "Awaiting confirmation of your M-Pesa payment. We will confirm as soon as it clears."}
                {order.paymentStatus === "pending" &&
                  (order.mpesa?.demo
                    ? order.mpesa.message
                    : "Payment will be confirmed by the store once processed.")}
                {order.paymentStatus === "failed" && "Payment did not go through. Please contact us to complete your order."}
              </p>
            </div>

            {/* summary */}
            <div className="rounded-2xl glass p-4">
              <div className="max-h-36 space-y-2 overflow-y-auto pr-1">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="relative h-10 w-9 shrink-0">
                      {item.image && <Image src={item.image} alt="" fill sizes="44px" className="object-contain" />}
                    </span>
                    <span className="flex-1 truncate text-xs text-foreground/85">{item.name}</span>
                    <span className="text-xs text-muted-foreground">×{item.quantity}</span>
                    <span className="text-xs font-semibold">{formatKSh(item.unitPrice * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 space-y-1 border-t border-white/10 pt-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatKSh(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span>{formatKSh(order.deliveryFee)}</span>
                </div>
                <div className="flex justify-between pt-1 font-display text-base font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatKSh(order.total)}</span>
                </div>
              </div>
              <div className="mt-3 flex items-start gap-2 border-t border-white/10 pt-3 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>
                  {order.location}
                  {order.instructions ? ` · ${order.instructions}` : ""}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {order.whatsappUrl ? (
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-2xl bg-emerald-500 font-semibold text-white hover:bg-emerald-400"
                >
                  <a href={order.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" aria-hidden />
                    Send order on WhatsApp
                  </a>
                </Button>
              ) : (
                <p className="rounded-xl glass p-3 text-center text-xs leading-relaxed text-muted-foreground">
                  The WhatsApp order message is ready — it will be sent once the store's WhatsApp number is
                  configured (Dashboard → Settings). Meanwhile, email us at{" "}
                  <a className="text-primary underline underline-offset-2" href={`mailto:${settings.storeEmail}`}>
                    {settings.storeEmail}
                  </a>
                  .
                </p>
              )}
              <Button
                onClick={closeAll}
                variant="outline"
                size="lg"
                className="h-11 rounded-2xl border-white/15 bg-white/5"
              >
                Continue shopping
              </Button>
            </div>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Field({
  id,
  label,
  icon,
  error,
  children,
}: {
  id: string;
  label: string;
  icon?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        {icon}
        {label}
      </Label>
      {children}
      {error && (
        <p role="alert" className="text-xs font-medium text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
