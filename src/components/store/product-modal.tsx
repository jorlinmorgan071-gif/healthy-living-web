"use client";

import { useMemo, useState } from "react";
import { Heart, Minus, MessageCircle, Plus, ShoppingBag, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/stores/cart";
import { useWishlist } from "@/stores/wishlist";
import { useUI } from "@/stores/ui";
import { CATEGORY_LABEL, type ProductSpec, type PublicSettings } from "@/types";
import { formatKSh, buildWhatsAppEnquiryMessage, buildOrderUrl } from "@/lib/whatsapp";
import { use3DCapable } from "@/hooks/use-3d-capable";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { ProductStage } from "./product-stage";
import { PImg } from "./p-img";

export function ProductModal({
  products,
  settings,
}: {
  products: ProductSpec[];
  settings: PublicSettings;
}) {
  const ui = useUI();
  const product = ui.modal === "product" ? ui.product : null;

  const related = useMemo(() => {
    if (!product) return [];
    const same = products.filter((p) => p.slug !== product.slug && p.category === product.category);
    const rest = products.filter((p) => p.slug !== product.slug && p.category !== product.category);
    return [...same, ...rest].slice(0, 4);
  }, [product, products]);

  if (!product) return null;

  return (
    <ProductModalInner
      key={product.slug}
      product={product}
      related={related}
      settings={settings}
    />
  );
}

function ProductModalInner({
  product,
  related,
  settings,
}: {
  product: ProductSpec;
  related: ProductSpec[];
  settings: PublicSettings;
}) {
  const ui = useUI();
  const capable = use3DCapable();
  const add = useCart((s) => s.add);
  const wishlist = useWishlist();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const wished = wishlist.slugs.includes(product.slug);
  const out = product.stock <= 0;

  const enquiryUrl = settings.whatsappNumber
    ? buildOrderUrl(settings.whatsappNumber, buildWhatsAppEnquiryMessage(product.name, product.price))
    : null;

  return (
    <Dialog open onOpenChange={(open) => !open && ui.closeModal()}>
      <DialogContent
        className="max-h-[94svh] w-[min(96vw,1080px)] sm:max-w-[min(96vw,1080px)] overflow-y-auto rounded-3xl border-white/10 bg-[#0b0f16]/85 p-0 backdrop-blur-2xl sm:p-0 gap-0"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">{product.name}</DialogTitle>
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] lg:h-[88svh]">
          {/* Visual — real photo on a card with the 3D beside it, swipeable */}
          <div className="relative h-[52svh] overflow-hidden rounded-t-3xl bg-[#070a10] lg:rounded-l-3xl lg:rounded-tr-none lg:h-auto lg:min-h-[560px]">
            <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4">
              <Badge variant="outline" className="border-white/15 bg-white/10 text-white backdrop-blur-md">
                {CATEGORY_LABEL[product.category]}
              </Badge>
            </div>
            <div className="absolute inset-0 flex flex-col p-4 pb-3 pt-12">
              <ProductStage product={product} capable={capable} variant="viewer" className="min-h-0 flex-1" />
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5 p-5 sm:p-7 lg:overflow-y-auto lg:pr-5 pb-6">
            <div>
              {product.variant && (
                <p className="eyebrow">{product.variant}</p>
              )}
              <h2 className="mt-1.5 font-display text-[clamp(1.35rem,3vw,2rem)] font-bold leading-tight text-foreground">
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-foreground">
                {formatKSh(product.price)}
              </span>
              {product.size && (
                <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-muted-foreground">
                  {product.size}
                </span>
              )}
              <span className={cn("text-xs font-medium", out ? "text-red-400" : "text-primary")}>
                {out ? "Out of stock" : product.stock <= 10 ? `Only ${product.stock} left` : "In stock"}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-foreground/85">{product.description}</p>

            {/* printed pack facts */}
            {product.specs.length > 0 && (
              <div className="rounded-2xl glass p-4">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  On the pack
                </p>
                <ul className="mt-2.5 flex flex-col gap-1.5">
                  {product.specs.slice(0, 6).map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs leading-relaxed text-foreground/80">
                      <span
                        aria-hidden
                        className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: product.accent }}
                      />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[0.65rem] leading-relaxed text-muted-foreground/70">
                  Printed text from the actual packaging — we never invent ingredients or claims.
                </p>
              </div>
            )}

            {/* quantity + actions */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-xl glass p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground disabled:opacity-30"
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-display font-bold" aria-live="polite">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                  disabled={quantity >= product.stock}
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                disabled={out}
                onClick={() => {
                  add(product, quantity);
                  toast({ title: "Added to cart", description: `${quantity} × ${product.name}` });
                  ui.closeModal();
                  ui.openCart();
                }}
                className="h-11 flex-1 min-w-[150px] rounded-xl bg-primary font-semibold text-primary-foreground hover:bg-emerald-500 active:scale-[0.98]"
              >
                <ShoppingBag className="mr-2 h-4 w-4" aria-hidden />
                Add to Cart
              </Button>
              <Button
                disabled={out}
                onClick={() => {
                  add(product, quantity);
                  ui.closeModal();
                  ui.openCheckout();
                }}
                className="h-11 flex-1 min-w-[140px] rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-[0_10px_36px_-10px_rgba(24,183,122,0.8)] hover:brightness-110 active:scale-[0.98]"
              >
                <Zap className="mr-2 h-4 w-4" aria-hidden />
                Buy Now
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => wishlist.toggle(product.slug)}
                className={cn(
                  "h-9 rounded-xl border-white/10 bg-white/5 text-xs",
                  wished && "border-rose-400/40 text-rose-300"
                )}
                aria-pressed={wished}
              >
                <Heart className={cn("mr-1.5 h-3.5 w-3.5", wished && "fill-current")} aria-hidden />
                {wished ? "Wishlisted" : "Add to Wishlist"}
              </Button>
              {enquiryUrl ? (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-9 rounded-xl border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-300 hover:bg-emerald-500/20"
                >
                  <a href={enquiryUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                    Enquire on WhatsApp
                  </a>
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  disabled
                  className="h-9 rounded-xl border-white/10 bg-white/5 text-xs text-muted-foreground"
                >
                  <MessageCircle className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                  WhatsApp not configured
                </Button>
              )}
            </div>

            <Separator className="bg-white/10" />

            {/* related */}
            <div>
              <p className="mb-3 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                You may also like
              </p>
              <div className="grid grid-cols-4 gap-2.5">
                {related.map((r) => (
                  <button
                    key={r.slug}
                    onClick={() => ui.openProduct(r)}
                    className="group flex flex-col items-center gap-1.5 rounded-xl glass p-2 transition-all hover:bg-white/10 hover:shadow-[0_0_24px_-6px_rgba(24,183,122,0.5)]"
                    aria-label={`View ${r.name}`}
                  >
                    <span className="relative aspect-square w-full">
                      <PImg
                        src={r.image}
                        alt={r.name}
                        sizes="120px"
                        className="object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </span>
                    <span className="text-[0.6rem] leading-tight text-muted-foreground line-clamp-2 group-hover:text-foreground">
                      {r.name.split("—")[0].trim()}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
