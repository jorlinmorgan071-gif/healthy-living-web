"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { BadgeCheck, Loader2, Lock, Save, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { formatKSh } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface AdminSettingsResponse {
  settings: {
    whatsapp_number: string;
    store_email: string;
    store_location: string;
    delivery_fee: number;
    delivery_note: string;
    allow_cod: boolean;
    allow_mpesa: boolean;
  };
  payment: { mpesaConfigured: boolean; env: string };
}

export function AdminSettings() {
  const qc = useQueryClient();
  const { toast } = useToast();

  const data = useQuery({
    queryKey: ["admin-settings"],
    queryFn: async (): Promise<AdminSettingsResponse> => {
      const res = await fetch("/api/admin/settings");
      return res.json();
    },
  });

  const [draft, setDraft] = useState<AdminSettingsResponse["settings"] | null>(null);
  const serverSettings = data.data?.settings ?? null;
  // show the server values until the user starts editing (draft wins afterwards)
  const form = draft ?? serverSettings;

  const update = (patch: Partial<AdminSettingsResponse["settings"]>) =>
    setDraft((d) => ({ ...(d ?? serverSettings ?? ({} as AdminSettingsResponse["settings"])), ...patch }));

  const save = useMutation({
    mutationFn: async () => {
      if (!form) return;
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          whatsapp_number: form.whatsapp_number,
          store_email: form.store_email,
          store_location: form.store_location,
          delivery_fee: Number(form.delivery_fee) || 0,
          delivery_note: form.delivery_note,
          allow_cod: form.allow_cod,
          allow_mpesa: form.allow_mpesa,
        }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error ?? "Save failed");
      return d;
    },
    onSuccess: () => {
      setDraft(null);
      qc.invalidateQueries({ queryKey: ["settings"] });
      qc.invalidateQueries({ queryKey: ["admin-settings"] });
      toast({ title: "Settings saved", description: "The storefront is updated instantly." });
    },
    onError: (e: Error) => toast({ title: "Could not save", description: e.message, variant: "destructive" }),
  });

  if (!form) {
    return (
      <div className="flex h-40 items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-primary" aria-label="Loading" />
      </div>
    );
  }

  const whatsappClean = form.whatsapp_number.replace(/[^\d]/g, "");
  const whatsappValid = whatsappClean.length >= 10;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-xl font-bold">Settings</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Store contact details, delivery pricing and payment options — saved changes go live immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {/* WhatsApp config */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl glass p-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Smartphone className="h-4 w-4" aria-hidden />
            </span>
            <h3 className="font-display text-sm font-bold">WhatsApp Business number</h3>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Input
              value={form.whatsapp_number}
              onChange={(e) => update({ whatsapp_number: e.target.value })}
              placeholder="+254 7XX XXX XXX"
              className="rounded-xl border-white/10 bg-white/5"
              inputMode="tel"
            />
            {form.whatsapp_number && (
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                  whatsappValid
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                    : "border-red-400/40 bg-red-500/15 text-red-300"
                )}
                title={whatsappValid ? "Valid number" : "Doesn't look like a valid number"}
              >
                {whatsappValid ? <BadgeCheck className="h-4 w-4" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}
              </span>
            )}
          </div>
          <p className="mt-2.5 text-[0.65rem] leading-relaxed text-muted-foreground">
            Used by the floating chat button, product enquiries, WhatsApp ordering and order
            confirmations — all via the official wa.me link format.
            {!form.whatsapp_number && " Currently not set, so WhatsApp buttons show a “not configured” state instead of inventing a number."}
          </p>
        </motion.section>

        {/* Store details */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl glass p-5"
        >
          <h3 className="font-display text-sm font-bold">Store details</h3>
          <div className="mt-4 flex flex-col gap-3">
            <div>
              <Label className="text-xs text-muted-foreground">Email</Label>
              <Input
                type="email"
                value={form.store_email}
                onChange={(e) => update({ store_email: e.target.value })}
                className="mt-1.5 rounded-xl border-white/10 bg-white/5"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Location</Label>
              <Input
                value={form.store_location}
                onChange={(e) => update({ store_location: e.target.value })}
                className="mt-1.5 rounded-xl border-white/10 bg-white/5"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Delivery note</Label>
              <Input
                value={form.delivery_note}
                onChange={(e) => update({ delivery_note: e.target.value })}
                className="mt-1.5 rounded-xl border-white/10 bg-white/5"
              />
            </div>
          </div>
        </motion.section>

        {/* Delivery fee */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl glass p-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 border border-primary/30 text-primary">
              <Wallet className="h-4 w-4" aria-hidden />
            </span>
            <h3 className="font-display text-sm font-bold">Delivery fee</h3>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <Input
              type="number"
              min={0}
              value={form.delivery_fee}
              onChange={(e) => update({ delivery_fee: Number(e.target.value) || 0 })}
              className="w-32 rounded-xl border-white/10 bg-white/5"
            />
            <span className="text-sm text-muted-foreground">
              → checkout total shows {formatKSh(Number(form.delivery_fee) || 0)} delivery
            </span>
          </div>
        </motion.section>

        {/* Payment methods */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl glass p-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/15 border border-sky-400/30 text-sky-300">
              <ShieldCheck className="h-4 w-4" aria-hidden />
            </span>
            <h3 className="font-display text-sm font-bold">Payment methods</h3>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-3">
            <div>
              <p className="text-xs font-semibold">M-Pesa (STK Push)</p>
              <p className="mt-0.5 text-[0.65rem] text-muted-foreground">
                {data.data?.payment.mpesaConfigured
                  ? `Daraja credentials detected (${data.data?.payment.env} environment) — STK push is live`
                  : "Daraja credentials not detected — checkout runs in clearly-labelled demo mode"}
              </p>
            </div>
            <Switch
              checked={form.allow_mpesa}
              onCheckedChange={(v) => update({ allow_mpesa: v })}
            />
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-3">
            <div>
              <p className="text-xs font-semibold">Cash on Delivery</p>
              <p className="mt-0.5 text-[0.65rem] text-muted-foreground">Collect payment when the order arrives</p>
            </div>
            <Switch
              checked={form.allow_cod}
              onCheckedChange={(v) => update({ allow_cod: v })}
            />
          </div>

          {!data.data?.payment.mpesaConfigured && (
            <div className="mt-4 rounded-xl border border-amber-400/25 bg-amber-400/10 p-3.5 text-[0.65rem] leading-relaxed text-amber-300">
              <p className="font-bold uppercase tracking-[0.14em] text-[0.6rem]">To enable live M-Pesa</p>
              <p className="mt-1.5">
                Set these server environment variables (never in frontend code):
                <br />
                <code className="text-amber-200/90">MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_SHORTCODE, MPESA_PASSKEY</code>
                <br />
                optionally <code className="text-amber-200/90">MPESA_ENV=production</code> and
                <code className="text-amber-200/90"> MPESA_CALLBACK_URL</code> for the payment
                confirmation callback. Until then, no order is ever marked paid automatically.
              </p>
            </div>
          )}
        </motion.section>
      </div>

      <div className="flex justify-end">
        <Button
          onClick={() => save.mutate()}
          disabled={save.isPending}
          size="lg"
          className="h-11 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-8 font-semibold text-white hover:brightness-110"
        >
          {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : (
            <>
              <Save className="mr-2 h-4 w-4" aria-hidden />
              Save settings
            </>
          )}
        </Button>
      </div>

      <PasswordSection />
    </div>
  );
}

function PasswordSection() {
  const { toast } = useToast();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");

  const change = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error ?? "Change failed");
      return d;
    },
    onSuccess: () => {
      setCurrent("");
      setNext("");
      toast({ title: "Password changed", description: "Use your new password next time you sign in." });
    },
    onError: (e: Error) => toast({ title: "Could not change password", description: e.message, variant: "destructive" }),
  });

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl glass p-5"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-muted-foreground">
          <Lock className="h-4 w-4" aria-hidden />
        </span>
        <h3 className="font-display text-sm font-bold">Change password</h3>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (next.length >= 8) change.mutate();
        }}
        className="mt-4 flex flex-wrap items-end gap-3"
      >
        <div className="flex-1 min-w-[180px]">
          <Label htmlFor="pw-current" className="text-xs text-muted-foreground">Current password</Label>
          <Input
            id="pw-current"
            type="password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            className="mt-1.5 rounded-xl border-white/10 bg-white/5"
            required
            autoComplete="current-password"
          />
        </div>
        <div className="flex-1 min-w-[180px]">
          <Label htmlFor="pw-new" className="text-xs text-muted-foreground">New password (min 8 chars)</Label>
          <Input
            id="pw-new"
            type="password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            className="mt-1.5 rounded-xl border-white/10 bg-white/5"
            required
            minLength={8}
            autoComplete="new-password"
          />
        </div>
        <Button
          type="submit"
          disabled={change.isPending || !current || next.length < 8}
          variant="outline"
          className="h-10 rounded-xl border-white/10 bg-white/5"
        >
          {change.isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : "Update password"}
        </Button>
      </form>
    </motion.section>
  );
}
