"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useUI } from "@/stores/ui";
import { CATEGORY_LABEL, type ProductSpec } from "@/types";
import { formatKSh } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function SearchDialog({ products }: { products: ProductSpec[] }) {
  const ui = useUI();
  const open = ui.modal === "search";

  return open ? <SearchDialogInner products={products} /> : null;
}

function SearchDialogInner({ products }: { products: ProductSpec[] }) {
  const ui = useUI();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return products.slice(0, 6);
    const q = query.trim().toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.variant ?? "").toLowerCase().includes(q) ||
          (p.tagline ?? "").toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, products]);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && ui.closeModal()}>
      <DialogContent
        className="top-[12%] translate-y-0 w-[min(96vw,620px)] sm:max-w-[min(96vw,620px)] rounded-3xl border-white/10 bg-[#0b0f16]/92 p-0 backdrop-blur-2xl gap-0"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">Search products</DialogTitle>
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search className="h-4.5 w-4.5 shrink-0 text-muted-foreground" aria-hidden />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the shop…"
            className="h-9 border-0 bg-transparent px-0 text-base shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/60"
            aria-label="Search products"
          />
          <kbd className="hidden rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 text-[0.65rem] text-muted-foreground sm:block">
            ESC
          </kbd>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">
              No products found for “{query}”.
            </p>
          ) : (
            results.map((product, i) => (
              <motion.button
                key={product.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => ui.openProduct(product)}
                className="flex w-full items-center gap-4 rounded-2xl px-3 py-2.5 text-left transition-colors hover:bg-white/10"
              >
                <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-xl bg-white/[0.04]">
                  <Image src={product.image} alt="" fill sizes="56px" className="object-contain" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">
                    {product.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {CATEGORY_LABEL[product.category]} · {product.tagline ?? product.size}
                  </span>
                </span>
                <span className="shrink-0 font-display text-sm font-bold text-primary">
                  {formatKSh(product.price)}
                </span>
              </motion.button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
