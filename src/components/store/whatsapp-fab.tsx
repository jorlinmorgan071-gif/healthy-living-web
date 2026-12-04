"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import type { PublicSettings } from "@/types";
import { buildOrderUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function WhatsAppFab({ settings }: { settings: PublicSettings }) {
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1600);
    return () => clearTimeout(t);
  }, []);

  const url = settings.whatsappNumber
    ? buildOrderUrl(settings.whatsappNumber, "Hello Healthy Living! 👋 I'd like to make an enquiry.")
    : null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-5 right-4 z-40 sm:bottom-6 sm:right-6"
        >
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="absolute bottom-16 right-0 w-[270px] rounded-2xl glass-deep p-4"
                role="dialog"
                aria-label="WhatsApp quick message"
              >
                <p className="font-display text-sm font-bold text-foreground">Chat with us</p>
                {url ? (
                  <>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      Product questions, orders or delivery — we reply personally on WhatsApp.
                    </p>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-500 text-sm font-semibold text-white transition-all hover:bg-emerald-400 active:scale-[0.97]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden />
                      Open WhatsApp
                    </a>
                  </>
                ) : (
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    The store&apos;s WhatsApp number isn&apos;t configured yet. The owner can set it in the
                    dashboard (Settings → WhatsApp number) — everything else is ready.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setExpanded((s) => !s)}
            aria-label={url ? "Open WhatsApp chat" : "WhatsApp information"}
            aria-expanded={expanded}
            className={cn(
              "group relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_14px_40px_-10px_rgba(37,211,102,0.6)] transition-all hover:scale-105 active:scale-95",
              url
                ? "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white"
                : "bg-white/10 border border-white/20 text-emerald-300 backdrop-blur-xl"
            )}
            style={url ? { backgroundColor: "#25D366", backgroundImage: "linear-gradient(135deg,#2fe071,#1eb856)" } : undefined}
          >
            <AnimatePresence mode="wait" initial={false}>
              {expanded ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="h-6 w-6" aria-hidden />
                </motion.span>
              ) : (
                <motion.span key="wa" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <WhatsAppGlyph className="h-7 w-7" />
                </motion.span>
              )}
            </AnimatePresence>
            {url && !expanded && (
              <span aria-hidden className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-white">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </span>
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.12c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24s-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.4-.12-.56.12-.17.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18s-.23-.16-.48-.27z" />
    </svg>
  );
}
