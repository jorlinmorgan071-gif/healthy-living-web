"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/types";
import { formatKSh } from "@/lib/whatsapp";
import { StatusPill } from "./admin-overview";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string | null;
  location: string;
  instructions: string | null;
  paymentMethod: string;
  status: string;
  paymentStatus: string;
  channel: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  mpesaResultDesc: string | null;
  createdAt: string;
  items: { id: string; name: string; unitPrice: number; quantity: number; image: string | null }[];
}

export function AdminOrders({ onSessionExpired }: { onSessionExpired: () => void }) {
  const qc = useQueryClient();
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const orders = useQuery({
    queryKey: ["admin-orders", statusFilter],
    queryFn: async (): Promise<AdminOrder[]> => {
      const res = await fetch(`/api/admin/orders?status=${statusFilter}`);
      if (res.status === 401) {
        onSessionExpired();
        return [];
      }
      const data = await res.json();
      return data.orders;
    },
    refetchInterval: 30_000,
  });

  const update = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; status?: string; paymentStatus?: string }) => {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Update failed");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-orders"] });
      qc.invalidateQueries({ queryKey: ["admin-stats"] });
      toast({ title: "Order updated" });
    },
    onError: () => toast({ title: "Could not update order", variant: "destructive" }),
  });

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: orders.data?.length ?? 0 };
    for (const o of orders.data ?? []) c[o.status] = (c[o.status] ?? 0) + 1;
    return c;
  }, [orders.data]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">Orders</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Update status as you process and deliver — customers&apos; payment status is verified, never assumed.
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {["all", ...ORDER_STATUSES].map((s) => (
          <Toggle
            key={s}
            variant="outline"
            size="sm"
            pressed={statusFilter === s}
            onPressedChange={() => setStatusFilter(s)}
            className="shrink-0 rounded-full border-white/10 bg-white/5 px-4 text-xs font-medium capitalize data-[state=on]:border-primary/50 data-[state=on]:bg-primary/15 data-[state=on]:text-primary"
          >
            {s}
          </Toggle>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {orders.isLoading && (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-primary" aria-label="Loading" />
          </div>
        )}
        {(orders.data ?? []).length === 0 && !orders.isLoading && (
          <div className="rounded-2xl glass p-10 text-center text-sm text-muted-foreground">
            No {statusFilter === "all" ? "" : statusFilter + " "}orders yet
          </div>
        )}
        {(orders.data ?? []).map((o) => (
          <motion.div
            key={o.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl glass overflow-hidden"
          >
            <button
              onClick={() => setExpanded(expanded === o.id ? null : o.id)}
              className="flex w-full flex-wrap items-center gap-3 p-4 text-left transition-colors hover:bg-white/[0.03]"
              aria-expanded={expanded === o.id}
            >
              <span className="font-mono text-xs font-bold text-primary">{o.orderNumber}</span>
              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
                {o.customerName}
              </span>
              <span className="hidden text-xs text-muted-foreground sm:block">{o.items.length} item{o.items.length === 1 ? "" : "s"}</span>
              <StatusPill status={o.status} />
              <StatusPill status={o.paymentStatus} />
              <span className="font-display text-sm font-bold">{formatKSh(o.total)}</span>
              <ChevronDown
                className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", expanded === o.id && "rotate-180")}
                aria-hidden
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded === o.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-white/10"
                >
                  <div className="grid grid-cols-1 gap-5 p-4 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        Items
                      </p>
                      <ul className="mt-2.5 flex flex-col gap-2">
                        {o.items.map((item) => (
                          <li key={item.id} className="flex items-center gap-3 text-xs">
                            <span className="relative h-10 w-9 shrink-0 rounded-lg bg-white/5">
                              {item.image && <Image src={item.image} alt="" fill sizes="40px" className="object-contain p-1" />}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-foreground/85">{item.name}</span>
                            <span className="text-muted-foreground">×{item.quantity}</span>
                            <span className="font-semibold">{formatKSh(item.unitPrice * item.quantity)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 space-y-1 border-t border-white/10 pt-3 text-xs">
                        <div className="flex justify-between text-muted-foreground">
                          <span>Subtotal</span><span>{formatKSh(o.subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Delivery</span><span>{formatKSh(o.deliveryFee)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-foreground">
                          <span>Total</span><span>{formatKSh(o.total)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="rounded-xl bg-white/[0.03] p-3.5 text-xs">
                        <p className="font-bold uppercase tracking-[0.14em] text-muted-foreground">Delivery</p>
                        <p className="mt-2 text-foreground/90">{o.customerName} · {o.phone}</p>
                        {o.email && <p className="mt-0.5 text-muted-foreground">{o.email}</p>}
                        <p className="mt-1 text-foreground/85">{o.location}</p>
                        {o.instructions && <p className="mt-1 text-muted-foreground italic">“{o.instructions}”</p>}
                        <p className="mt-2 text-[0.62rem] text-muted-foreground/70">
                          {new Date(o.createdAt).toLocaleString("en-KE")} · via {o.channel}
                          {o.mpesaResultDesc ? ` · ${o.mpesaResultDesc}` : ""}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="mb-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                            Order status
                          </p>
                          <Select value={o.status} onValueChange={(v) => update.mutate({ id: o.id, status: v })}>
                            <SelectTrigger className="h-9 rounded-xl border-white/10 bg-white/5 text-xs capitalize">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="border-white/10 bg-popover">
                              {ORDER_STATUSES.map((s) => (
                                <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <p className="mb-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                            Payment status
                          </p>
                          <Select value={o.paymentStatus} onValueChange={(v) => update.mutate({ id: o.id, paymentStatus: v })}>
                            <SelectTrigger className="h-9 rounded-xl border-white/10 bg-white/5 text-xs capitalize">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="border-white/10 bg-popover">
                              {PAYMENT_STATUSES.map((s) => (
                                <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="h-9 rounded-xl border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-300"
                      >
                        <a
                          href={`https://wa.me/${o.phone.replace(/^0/, "254")}?text=${encodeURIComponent(
                            `Hello ${o.customerName}, this is Healthy Living about your order ${o.orderNumber} (${formatKSh(o.total)}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Message customer on WhatsApp
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
