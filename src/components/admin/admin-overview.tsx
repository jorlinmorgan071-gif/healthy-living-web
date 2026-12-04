"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, Package, ShoppingBag, TrendingUp, Users, Wallet } from "lucide-react";
import { formatKSh } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface StatsResponse {
  stats: {
    totalOrders: number;
    newOrders: number;
    deliveredOrders: number;
    paidRevenue: number;
    pendingPayment: number;
    totalCustomers: number;
    activeProducts: number;
    lowStock: { name: string; stock: number; slug: string }[];
  };
  recentOrders: {
    id: string;
    orderNumber: string;
    customerName: string;
    total: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
    items: { name: string; quantity: number }[];
  }[];
  topProducts: { name: string; image: string | null; _sum: { quantity: number | null }; _count: { _all: number } }[];
  revenueByDay: Record<string, { revenue: number; orders: number }>;
}

export function AdminOverview({ onSessionExpired }: { onSessionExpired: () => void }) {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async (): Promise<StatsResponse> => {
      const res = await fetch("/api/admin/stats");
      if (res.status === 401) {
        onSessionExpired();
        throw new Error("Unauthorized");
      }
      return res.json();
    },
    refetchInterval: 30_000,
  });

  if (isLoading || !data) {
    return <div className="flex h-64 items-center justify-center text-muted-foreground">Loading overview…</div>;
  }

  const s = data.stats;
  const chartData = Object.entries(data.revenueByDay)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, v]) => ({
      day: day.slice(5).replace("-", "/"),
      revenue: v.revenue,
      orders: v.orders,
    }));

  const cards = [
    { label: "Paid revenue", value: formatKSh(s.paidRevenue), icon: Wallet, accent: "text-emerald-400" },
    { label: "Total orders", value: String(s.totalOrders), icon: ShoppingBag, accent: "text-primary" },
    { label: "New orders", value: String(s.newOrders), icon: TrendingUp, accent: "text-sky-400" },
    { label: "Delivered", value: String(s.deliveredOrders), icon: Package, accent: "text-violet-300" },
    { label: "Customers", value: String(s.totalCustomers), icon: Users, accent: "text-amber-300" },
    { label: "Pending payments", value: String(s.pendingPayment), icon: AlertTriangle, accent: "text-rose-300" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-xl font-bold">Overview</h2>
        <p className="mt-1 text-xs text-muted-foreground">Live snapshot of your store.</p>
      </div>

      {/* stat cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl glass p-4"
          >
            <c.icon className={cn("h-4.5 w-4.5", c.accent)} aria-hidden />
            <p className="mt-3 font-display text-lg font-bold leading-none">{c.value}</p>
            <p className="mt-1.5 text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
              {c.label}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.4fr_1fr]">
        {/* revenue chart */}
        <div className="rounded-2xl glass p-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Paid revenue · last 14 days
          </p>
          <div className="mt-4 h-56">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#18B77A" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#18B77A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="day" tick={{ fill: "#A4AFB9", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#A4AFB9", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "#0d121a",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                    labelStyle={{ color: "#F5F7FA" }}
                    formatter={(value: number) => [formatKSh(value), "Revenue"]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#18B77A" strokeWidth={2} fill="url(#rev)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                No orders in the last 14 days yet
              </div>
            )}
          </div>
        </div>

        {/* top products */}
        <div className="rounded-2xl glass p-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Best sellers · by units
          </p>
          <ul className="mt-4 flex flex-col gap-3 max-h-56 overflow-y-auto pr-1">
            {data.topProducts.length === 0 && (
              <li className="text-xs text-muted-foreground">No sales yet</li>
            )}
            {data.topProducts.map((p, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="relative h-10 w-9 shrink-0 rounded-lg bg-white/5">
                  {p.image && <Image src={p.image} alt="" fill sizes="40px" className="object-contain p-1" />}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs text-foreground/85">{p.name}</span>
                <span className="rounded-lg bg-primary/15 px-2 py-0.5 text-[0.65rem] font-bold text-primary">
                  {p._sum.quantity ?? 0} sold
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.4fr_1fr]">
        {/* recent orders */}
        <div className="rounded-2xl glass p-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Recent orders
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-left text-muted-foreground/70">
                  <th className="pb-2 pr-4 font-medium">Ref</th>
                  <th className="pb-2 pr-4 font-medium">Customer</th>
                  <th className="pb-2 pr-4 font-medium">Items</th>
                  <th className="pb-2 pr-4 font-medium">Total</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentOrders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-muted-foreground">
                      No orders yet
                    </td>
                  </tr>
                )}
                {data.recentOrders.map((o) => (
                  <tr key={o.id} className="border-t border-white/5">
                    <td className="py-2.5 pr-4 font-mono font-semibold text-primary">{o.orderNumber}</td>
                    <td className="py-2.5 pr-4 text-foreground/85">{o.customerName}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">
                      {o.items.reduce((a, b) => a + b.quantity, 0)}
                    </td>
                    <td className="py-2.5 pr-4 font-semibold">{formatKSh(o.total)}</td>
                    <td className="py-2.5">
                      <StatusPill status={o.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* low stock */}
        <div className="rounded-2xl glass p-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Low stock · 10 or fewer
          </p>
          <ul className="mt-4 flex flex-col gap-3 max-h-56 overflow-y-auto pr-1">
            {s.lowStock.length === 0 && (
              <li className="text-xs text-muted-foreground">All products well stocked</li>
            )}
            {s.lowStock.map((p) => (
              <li key={p.slug} className="flex items-center justify-between gap-3 text-xs">
                <span className="truncate text-foreground/85">{p.name}</span>
                <span
                  className={cn(
                    "rounded-lg px-2 py-0.5 font-bold",
                    p.stock === 0 ? "bg-red-500/15 text-red-300" : "bg-amber-400/15 text-amber-300"
                  )}
                >
                  {p.stock} left
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    new: "bg-sky-400/15 text-sky-300 border-sky-400/30",
    confirmed: "bg-primary/15 text-primary border-primary/30",
    processing: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    delivered: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    cancelled: "bg-red-500/15 text-red-300 border-red-400/30",
    paid: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    pending: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    processing_pay: "bg-sky-400/15 text-sky-300 border-sky-400/30",
    failed: "bg-red-500/15 text-red-300 border-red-400/30",
    manual: "bg-violet-400/15 text-violet-300 border-violet-400/30",
  };
  const cls = map[status] ?? "bg-white/10 text-muted-foreground border-white/15";
  return (
    <span className={cn("inline-flex rounded-full border px-2 py-0.5 text-[0.62rem] font-bold capitalize", cls)}>
      {status}
    </span>
  );
}
