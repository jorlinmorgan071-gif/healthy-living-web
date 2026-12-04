"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Loader2, LogOut, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/store/brand-logo";
import { useUI } from "@/stores/ui";
import { AdminDashboard } from "./admin-dashboard";
import { useToast } from "@/hooks/use-toast";

export function AdminOverlay() {
  const ui = useUI();
  const open = ui.modal === "admin";
  const { toast } = useToast();
  const [creds, setCreds] = useState({ username: "", password: "" });

  const session = useQuery({
    queryKey: ["admin-session"],
    queryFn: async () => {
      const res = await fetch("/api/admin/session");
      if (!res.ok) return { authenticated: false };
      return res.json();
    },
    enabled: open,
    retry: false,
  });

  const login = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creds),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Login failed");
      return data;
    },
    onSuccess: () => {
      session.refetch();
      toast({ title: "Welcome back", description: "Signed in to the owner dashboard." });
    },
    onError: (e: Error) => toast({ title: "Sign in failed", description: e.message, variant: "destructive" }),
  });

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    session.refetch();
  };

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex flex-col bg-[#06090d]/97 backdrop-blur-2xl"
      role="dialog"
      aria-label="Owner dashboard"
    >
      {/* header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <BrandLogo compact />
          <span className="hidden rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-primary sm:inline">
            Owner Dashboard
          </span>
        </div>
        <div className="flex items-center gap-2">
          {session.data?.authenticated && (
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="h-9 rounded-xl border-white/10 bg-white/5 text-xs"
            >
              <LogOut className="mr-1.5 h-3.5 w-3.5" aria-hidden />
              Sign out
            </Button>
          )}
          <button
            onClick={ui.closeModal}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
            aria-label="Close dashboard"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* body */}
      {session.isLoading ? (
        <div className="flex flex-1 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Loading" />
        </div>
      ) : session.data?.authenticated ? (
        <AdminDashboard onSessionExpired={() => session.refetch()} />
      ) : (
        <div className="flex flex-1 items-center justify-center px-4">
          <motion.form
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={(e) => {
              e.preventDefault();
              login.mutate();
            }}
            className="w-full max-w-sm rounded-3xl glass-deep p-7"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 border border-primary/30 text-primary">
              <ShieldCheck className="h-6 w-6" aria-hidden />
            </div>
            <h2 className="mt-5 font-display text-xl font-bold">Owner sign in</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Manage products, prices, stock, orders and customers — secured with server-side
              authentication.
            </p>

            <div className="mt-6 flex flex-col gap-4">
              <div>
                <Label htmlFor="ad-user" className="text-xs text-muted-foreground">Username</Label>
                <Input
                  id="ad-user"
                  required
                  autoComplete="username"
                  value={creds.username}
                  onChange={(e) => setCreds((c) => ({ ...c, username: e.target.value }))}
                  className="mt-1.5 rounded-xl border-white/10 bg-white/5"
                />
              </div>
              <div>
                <Label htmlFor="ad-pass" className="text-xs text-muted-foreground">Password</Label>
                <Input
                  id="ad-pass"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={creds.password}
                  onChange={(e) => setCreds((c) => ({ ...c, password: e.target.value }))}
                  className="mt-1.5 rounded-xl border-white/10 bg-white/5"
                />
              </div>
              <Button
                type="submit"
                disabled={login.isPending || !creds.username || !creds.password}
                className="h-11 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold text-white hover:brightness-110"
              >
                {login.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                    Signing in…
                  </>
                ) : (
                  "Sign in"
                )}
              </Button>
              <p className="text-center text-[0.65rem] leading-relaxed text-muted-foreground/60">
                Default credentials are set via ADMIN_USERNAME / ADMIN_PASSWORD environment
                variables. Change the password from Settings after first sign-in.
              </p>
            </div>
          </motion.form>
        </div>
      )}
    </motion.div>
  );
}
