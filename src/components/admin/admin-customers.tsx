"use client";

import { useQuery } from "@tanstack/react-query";
import { Loader2, Users } from "lucide-react";
import { formatKSh } from "@/lib/whatsapp";

interface AdminCustomer {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  ordersCount: number;
  totalSpent: number;
  lastOrderAt: string;
}

export function AdminCustomers({ onSessionExpired }: { onSessionExpired: () => void }) {
  const customers = useQuery({
    queryKey: ["admin-customers"],
    queryFn: async (): Promise<AdminCustomer[]> => {
      const res = await fetch("/api/admin/customers");
      if (res.status === 401) {
        onSessionExpired();
        return [];
      }
      const data = await res.json();
      return data.customers;
    },
  });

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-bold">Customers</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Everyone who has placed an order — built automatically from checkout.
        </p>
      </div>

      {customers.isLoading ? (
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-primary" aria-label="Loading" />
        </div>
      ) : (customers.data ?? []).length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl glass p-12 text-center">
          <Users className="h-8 w-8 text-muted-foreground" aria-hidden />
          <p className="text-sm text-muted-foreground">No customers yet — they&apos;ll appear after the first order</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl glass">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Contact</th>
                <th className="p-4 font-medium">Orders</th>
                <th className="p-4 font-medium">Spent</th>
                <th className="p-4 font-medium">Last order</th>
              </tr>
            </thead>
            <tbody>
              {(customers.data ?? []).map((c) => (
                <tr key={c.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                  <td className="p-4 text-xs font-semibold">{c.name}</td>
                  <td className="p-4 text-xs text-muted-foreground">
                    {c.phone}
                    {c.email ? ` · ${c.email}` : ""}
                  </td>
                  <td className="p-4">
                    <span className="rounded-lg bg-primary/15 px-2 py-0.5 text-[0.65rem] font-bold text-primary">
                      {c.ordersCount}
                    </span>
                  </td>
                  <td className="p-4 text-xs font-semibold">{formatKSh(c.totalSpent)}</td>
                  <td className="p-4 text-xs text-muted-foreground">
                    {new Date(c.lastOrderAt).toLocaleDateString("en-KE", { day: "numeric", month: "short" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
