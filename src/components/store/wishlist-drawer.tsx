"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/stores/wishlist";
import { useCart } from "@/stores/cart";
import { useUI } from "@/stores/ui";
import type { ProductSpec } from "@/types";
import { formatKSh } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";

export function WishlistDrawer({ products }: { products: ProductSpec[] }) {
  const ui = useUI();
  const open = ui.modal === "wishlist";
  const wishlist = useWishlist();
  const add = useCart((s) => s.add);
  const { toast } = useToast();

  const items = wishlist.slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is ProductSpec => Boolean(p));

  return (
    <Sheet open={open} onOpenChange={(o) => !o && ui.closeModal()}>
      <SheetContent className="flex w-full flex-col border-white/10 bg-[#0b0f16]/95 backdrop-blur-2xl sm:max-w-md p-0">
        <SheetHeader className="px-5 border-b border-white/10 pt-5 pb-3">
          <SheetTitle className="flex items-center gap-2.5 font-display text-lg font-bold">
            <Heart className="h-5 w-5 text-rose-400" aria-hidden />
            Wishlist
            {items.length > 0 && (
              <span className="rounded-full bg-rose-400/15 border border-rose-400/40 px-2.5 py-0.5 text-xs font-bold text-rose-300">
                {items.length}
              </span>
            )}
          </SheetTitle>
          <SheetDescription className="text-xs">Saved for later — add them to your cart anytime.</SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full glass">
              <Heart className="h-8 w-8 text-muted-foreground" aria-hidden />
            </div>
            <p className="font-display text-lg font-semibold text-foreground">Nothing saved yet</p>
            <p className="text-sm text-muted-foreground">
              Tap the heart on any product to keep it here.
            </p>
            <Button
              onClick={() => {
                ui.closeModal();
                document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-xl bg-primary font-semibold text-primary-foreground"
            >
              Discover products
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {items.map((product, i) => (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="mb-3 flex gap-3.5 rounded-2xl glass p-3"
                >
                  <button
                    className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-white/[0.04]"
                    onClick={() => ui.openProduct(product)}
                    aria-label={`View ${product.name}`}
                  >
                    <Image src={product.image} alt={product.name} fill sizes="90px" className="object-contain" />
                  </button>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">{product.name}</p>
                        <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
                          {product.tagline ?? product.variant}
                        </p>
                      </div>
                      <button
                        onClick={() => wishlist.remove(product.slug)}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-red-500/15 hover:text-red-400"
                        aria-label={`Remove ${product.name} from wishlist`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <span className="font-display text-base font-bold text-foreground">
                        {formatKSh(product.price)}
                      </span>
                      <Button
                        size="sm"
                        disabled={product.stock <= 0}
                        onClick={() => {
                          add(product);
                          toast({ title: "Added to cart", description: product.name });
                        }}
                        className="h-8 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-emerald-500"
                      >
                        <ShoppingBag className="mr-1 h-3.5 w-3.5" aria-hidden />
                        Add
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="border-t border-white/10 px-5 py-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => wishlist.clear()}
                className="w-full rounded-xl text-xs text-muted-foreground hover:text-red-400"
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                Clear wishlist
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
