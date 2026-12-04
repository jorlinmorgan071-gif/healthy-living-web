"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  BarChart3,
  Boxes,
  LayoutDashboard,
  MessageSquareText,
  Package,
  Settings2,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminOverview } from "./admin-overview";
import { AdminProducts } from "./admin-products";
import { AdminOrders } from "./admin-orders";
import { AdminCustomers } from "./admin-customers";
import { AdminSettings } from "./admin-settings";
import { AdminMessages } from "./admin-messages";

const TABS = [
  { value: "overview", label: "Overview", icon: LayoutDashboard },
  { value: "products", label: "Products", icon: Package },
  { value: "orders", label: "Orders", icon: Boxes },
  { value: "customers", label: "Customers", icon: Users },
  { value: "messages", label: "Messages", icon: MessageSquareText },
  { value: "settings", label: "Settings", icon: Settings2 },
] as const;

type Tab = (typeof TABS)[number]["value"];

export function AdminDashboard({ onSessionExpired }: { onSessionExpired: () => void }) {
  const [tab, setTab] = useState<Tab>("overview");

  const unread = useQuery({
    queryKey: ["admin-messages-unread"],
    queryFn: async () => {
      const res = await fetch("/api/admin/messages");
      if (res.status === 401) {
        onSessionExpired();
        return { count: 0 };
      }
      const data = await res.json();
      return { count: (data.messages ?? []).filter((m: { read: boolean }) => !m.read).length };
    },
    refetchInterval: 60_000,
  });

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* sidebar */}
      <nav
        aria-label="Dashboard sections"
        className="hidden w-56 shrink-0 flex-col gap-1 border-r border-white/10 p-3 md:flex"
      >
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={cn(
              "relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
              tab === t.value
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
            )}
          >
            <t.icon className="h-4 w-4" aria-hidden />
            {t.label}
            {t.value === "messages" && (unread.data?.count ?? 0) > 0 && (
              <span className="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-[0.6rem] font-bold text-primary-foreground">
                {unread.data?.count}
              </span>
            )}
            {tab === t.value && (
              <motion.span
                layoutId="admin-tab"
                className="absolute inset-y-1 left-0 w-1 rounded-full bg-primary"
              />
            )}
          </button>
        ))}
        <div className="mt-auto rounded-2xl glass p-3.5">
          <p className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <BarChart3 className="h-3.5 w-3.5 text-primary" aria-hidden />
            Healthy Living
          </p>
          <p className="mt-1 text-[0.65rem] leading-relaxed text-muted-foreground">
            Owner console — everything you edit here appears live on the storefront.
          </p>
        </div>
      </nav>

      {/* mobile tabs */}
      <div className="absolute inset-x-0 top-[57px] z-10 flex gap-2 overflow-x-auto border-b border-white/10 bg-[#06090d]/95 px-3 py-2 backdrop-blur-xl no-scrollbar md:hidden">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              tab === t.value ? "bg-primary/15 text-primary" : "text-muted-foreground"
            )}
          >
            <t.icon className="h-3.5 w-3.5" aria-hidden />
            {t.label}
            {t.value === "messages" && (unread.data?.count ?? 0) > 0 && (
              <span className="rounded-full bg-primary px-1.5 text-[0.55rem] font-bold text-primary-foreground">
                {unread.data?.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* content */}
      <div className="flex-1 overflow-y-auto p-4 pt-14 sm:p-6 md:pt-6">
        {tab === "overview" && <AdminOverview onSessionExpired={onSessionExpired} />}
        {tab === "products" && <AdminProducts onSessionExpired={onSessionExpired} />}
        {tab === "orders" && <AdminOrders onSessionExpired={onSessionExpired} />}
        {tab === "customers" && <AdminCustomers onSessionExpired={onSessionExpired} />}
        {tab === "messages" && <AdminMessages onSessionExpired={onSessionExpired} />}
        {tab === "settings" && <AdminSettings />}
      </div>
    </div>
  );
}
