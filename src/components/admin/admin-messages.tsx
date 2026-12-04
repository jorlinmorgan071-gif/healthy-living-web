"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Check, Loader2, Mail, MessageSquareText } from "lucide-react";
import { formatKSh } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface AdminMessage {
  id: string;
  name: string;
  contact: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export function AdminMessages({ onSessionExpired }: { onSessionExpired: () => void }) {
  const qc = useQueryClient();
  const { toast } = useToast();

  const messages = useQuery({
    queryKey: ["admin-messages"],
    queryFn: async (): Promise<AdminMessage[]> => {
      const res = await fetch("/api/admin/messages");
      if (res.status === 401) {
        onSessionExpired();
        return [];
      }
      const data = await res.json();
      return data.messages;
    },
    refetchInterval: 60_000,
  });

  const markRead = useMutation({
    mutationFn: async (id: string) => {
      await fetch("/api/admin/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, read: true }),
      });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-messages"] }),
  });

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-bold">Messages</h2>
        <p className="mt-1 text-xs text-muted-foreground">From the contact form on the storefront.</p>
      </div>

      {messages.isLoading ? (
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-primary" aria-label="Loading" />
        </div>
      ) : (messages.data ?? []).length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl glass p-12 text-center">
          <MessageSquareText className="h-8 w-8 text-muted-foreground" aria-hidden />
          <p className="text-sm text-muted-foreground">No messages yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {(messages.data ?? []).map((m, i) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={cn(
                "rounded-2xl glass p-5",
                !m.read && "border-primary/30 bg-primary/[0.06]"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">{m.name}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Mail className="h-3 w-3" aria-hidden />
                    {m.contact}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.62rem] text-muted-foreground/70">
                    {new Date(m.createdAt).toLocaleString("en-KE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                  </span>
                  {!m.read && (
                    <button
                      onClick={() => markRead.mutate(m.id)}
                      className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-primary/15 hover:text-primary"
                      aria-label="Mark as read"
                      title="Mark as read"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-3 rounded-xl bg-white/[0.03] p-3.5 text-xs leading-relaxed text-foreground/85">
                {m.message}
              </p>
              {m.contact.replace(/\D/g, "").length >= 9 && (
                <a
                  href={`https://wa.me/${m.contact.replace(/\D/g, "").replace(/^0/, "254")}?text=${encodeURIComponent(`Hello ${m.name}, this is Healthy Living — thank you for your message.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                >
                  Reply on WhatsApp
                </a>
              )}
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
