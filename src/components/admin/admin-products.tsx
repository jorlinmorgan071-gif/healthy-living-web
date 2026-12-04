"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CATEGORIES, type ProductSpec } from "@/types";
import { formatKSh } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type ProductForm = {
  slug: string;
  name: string;
  category: ProductSpec["category"];
  variant: string;
  tagline: string;
  description: string;
  price: string;
  size: string;
  image: string;
  imageAlt: string;
  poster: string;
  label3d: string;
  shape: ProductSpec["shape"];
  capColor: string;
  accent: string;
  specs: string;
  packaging: string;
  stock: string;
  badge: string;
  featured: boolean;
  active: boolean;
  sortOrder: string;
};

const EMPTY: ProductForm = {
  slug: "",
  name: "",
  category: "body",
  variant: "",
  tagline: "",
  description: "",
  price: "",
  size: "",
  image: "",
  imageAlt: "",
  poster: "",
  label3d: "",
  shape: "bottle",
  capColor: "#F4F3EF",
  accent: "#18B77A",
  specs: "",
  packaging: "",
  stock: "50",
  badge: "",
  featured: false,
  active: true,
  sortOrder: "99",
};

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);
}

export function AdminProducts({ onSessionExpired }: { onSessionExpired: () => void }) {
  const qc = useQueryClient();
  const { toast } = useToast();
  const [editing, setEditing] = useState<ProductSpec | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<ProductForm>(EMPTY);
  const [deleteTarget, setDeleteTarget] = useState<ProductSpec | null>(null);
  const [search, setSearch] = useState("");

  const products = useQuery({
    queryKey: ["admin-products"],
    queryFn: async (): Promise<ProductSpec[]> => {
      const res = await fetch("/api/admin/products");
      if (res.status === 401) {
        onSessionExpired();
        return [];
      }
      const data = await res.json();
      return data.products;
    },
  });

  const save = useMutation({
    mutationFn: async () => {
      const payload = {
        slug: form.slug || slugify(form.name),
        name: form.name,
        category: form.category,
        variant: form.variant || null,
        tagline: form.tagline || null,
        description: form.description,
        price: Number(form.price) || 0,
        size: form.size || null,
        image: form.image,
        imageAlt: form.imageAlt || null,
        poster: form.poster || null,
        label3d: form.label3d || null,
        shape: form.shape,
        capColor: form.capColor,
        accent: form.accent,
        specs: form.specs.split("\n").map((s) => s.trim()).filter(Boolean),
        packaging: form.packaging || null,
        stock: Number(form.stock) || 0,
        badge: form.badge || null,
        featured: form.featured,
        active: form.active,
        sortOrder: Number(form.sortOrder) || 0,
      };
      const url = editing ? `/api/admin/products/${editing.id}` : "/api/admin/products";
      const res = await fetch(url, {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Save failed");
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      toast({ title: editing ? "Product updated" : "Product created", description: form.name });
      setEditing(null);
      setCreating(false);
    },
    onError: (e: Error) => toast({ title: "Could not save", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      toast({ title: "Product deleted" });
      setDeleteTarget(null);
    },
    onError: () => toast({ title: "Could not delete", variant: "destructive" }),
  });

  const filtered = useMemo(() => {
    const list = products.data ?? [];
    if (!search.trim()) return list;
    const q = search.toLowerCase();
    return list.filter((p) => p.name.toLowerCase().includes(q) || p.slug.includes(q));
  }, [products.data, search]);

  const openEdit = (p: ProductSpec) => {
    setEditing(p);
    setCreating(false);
    setForm({
      slug: p.slug,
      name: p.name,
      category: p.category,
      variant: p.variant ?? "",
      tagline: p.tagline ?? "",
      description: p.description,
      price: String(p.price),
      size: p.size ?? "",
      image: p.image,
      imageAlt: p.imageAlt ?? "",
      poster: p.poster ?? "",
      label3d: p.label3d ?? "",
      shape: p.shape,
      capColor: p.capColor,
      accent: p.accent,
      specs: p.specs.join("\n"),
      packaging: p.packaging ?? "",
      stock: String(p.stock),
      badge: p.badge ?? "",
      featured: p.featured,
      active: p.active,
      sortOrder: String(p.sortOrder),
    });
  };

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setForm(EMPTY);
  };

  const valid =
    form.name.trim().length >= 2 &&
    (form.slug.length >= 2 || form.name.trim().length >= 2) &&
    form.description.trim().length >= 10 &&
    Number(form.price) > 0 &&
    form.image.trim().length > 0;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">Products</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {products.data?.length ?? 0} products · edit prices, stock, photos and details
          </p>
        </div>
        <div className="flex gap-2">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            className="h-9 w-44 rounded-xl border-white/10 bg-white/5 text-xs"
          />
          <Button onClick={openCreate} size="sm" className="h-9 rounded-xl bg-primary font-semibold text-primary-foreground">
            <Plus className="mr-1.5 h-4 w-4" aria-hidden />
            Add product
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl glass">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
              <th className="p-4 font-medium">Product</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Price</th>
              <th className="p-4 font-medium">Stock</th>
              <th className="p-4 font-medium">State</th>
              <th className="p-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.isLoading && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-muted-foreground">
                  <Loader2 className="mx-auto h-5 w-5 animate-spin" aria-label="Loading" />
                </td>
              </tr>
            )}
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <span className="relative h-12 w-10 shrink-0 rounded-lg bg-white/5">
                      <Image src={p.image} alt="" fill sizes="48px" className="object-contain p-1" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-foreground">{p.name}</p>
                      <p className="text-[0.65rem] text-muted-foreground">{p.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="p-3 text-xs capitalize text-muted-foreground">{p.category}</td>
                <td className="p-3 text-xs font-semibold">{formatKSh(p.price)}</td>
                <td className="p-3">
                  <span
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[0.65rem] font-bold",
                      p.stock === 0 ? "bg-red-500/15 text-red-300" : p.stock <= 10 ? "bg-amber-400/15 text-amber-300" : "bg-emerald-500/10 text-emerald-300"
                    )}
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-1.5">
                    {p.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 border border-amber-400/25 px-2 py-0.5 text-[0.6rem] font-bold text-amber-300">
                        <Star className="h-2.5 w-2.5 fill-current" aria-hidden />
                        Featured
                      </span>
                    )}
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[0.6rem] font-bold",
                        p.active
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                          : "border-white/15 bg-white/5 text-muted-foreground"
                      )}
                    >
                      {p.active ? "Live" : "Hidden"}
                    </span>
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex justify-end gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEdit(p)}
                      className="h-8 rounded-lg border-white/10 bg-white/5 px-2.5"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setDeleteTarget(p)}
                      className="h-8 rounded-lg border-red-400/20 bg-red-500/10 px-2.5 text-red-300 hover:bg-red-500/20"
                      aria-label={`Delete ${p.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* create / edit dialog */}
      {(creating || editing) && (
        <Dialog open onOpenChange={(o) => !o && (setCreating(false), setEditing(null))}>
          <DialogContent className="max-h-[92svh] w-[min(96vw,760px)] overflow-y-auto rounded-3xl border-white/10 bg-[#0b0f16]/95 p-0 backdrop-blur-2xl gap-0">
            <DialogTitle className="border-b border-white/10 px-6 py-4 font-display text-lg font-bold">
              {editing ? `Edit — ${editing.name}` : "Add a new product"}
            </DialogTitle>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (valid) save.mutate();
              }}
              className="grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-2"
            >
              <FormCell label="Product name" full>
                <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" required />
              </FormCell>
              <FormCell label="Slug (URL)" hint="lowercase-with-dashes">
                <Input value={form.slug} placeholder="auto from name" onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="rounded-xl border-white/10 bg-white/5 font-mono text-xs" />
              </FormCell>
              <FormCell label="Category">
                <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v as ProductSpec["category"] }))}>
                  <SelectTrigger className="rounded-xl border-white/10 bg-white/5"><SelectValue /></SelectTrigger>
                  <SelectContent className="border-white/10 bg-popover">
                    {CATEGORIES.filter((c) => c.value !== "all").map((c) => (
                      <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormCell>
              <FormCell label="Variant" hint="e.g. Vanilla">
                <Input value={form.variant} onChange={(e) => setForm((f) => ({ ...f, variant: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" />
              </FormCell>
              <FormCell label="Tagline">
                <Input value={form.tagline} onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" />
              </FormCell>
              <FormCell label="Description" full hint="shown on product page">
                <Textarea rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className="resize-none rounded-xl border-white/10 bg-white/5" required />
              </FormCell>
              <FormCell label="Price (KSh)">
                <Input type="number" min={1} value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" required />
              </FormCell>
              <FormCell label="Size" hint="e.g. 200ml">
                <Input value={form.size} onChange={(e) => setForm((f) => ({ ...f, size: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" />
              </FormCell>
              <FormCell label="Stock">
                <Input type="number" min={0} value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" />
              </FormCell>
              <FormCell label="Badge" hint="e.g. Bestseller">
                <Input value={form.badge} onChange={(e) => setForm((f) => ({ ...f, badge: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" />
              </FormCell>
              <FormCell label="3D shape" hint="used by the 3D viewer">
                <Select value={form.shape} onValueChange={(v) => setForm((f) => ({ ...f, shape: v as ProductSpec["shape"] }))}>
                  <SelectTrigger className="rounded-xl border-white/10 bg-white/5"><SelectValue /></SelectTrigger>
                  <SelectContent className="border-white/10 bg-popover">
                    <SelectItem value="bottle">Bottle</SelectItem>
                    <SelectItem value="tube">Tube (lip balm)</SelectItem>
                    <SelectItem value="jar">Jar (hair food)</SelectItem>
                    <SelectItem value="pack">Pack (pads)</SelectItem>
                  </SelectContent>
                </Select>
              </FormCell>
              <FormCell label="Cap color">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={form.capColor}
                    onChange={(e) => setForm((f) => ({ ...f, capColor: e.target.value }))}
                    className="h-9 w-12 cursor-pointer rounded-lg border border-white/10 bg-transparent"
                    aria-label="Cap color"
                  />
                  <Input value={form.capColor} onChange={(e) => setForm((f) => ({ ...f, capColor: e.target.value }))} className="rounded-xl border-white/10 bg-white/5 font-mono text-xs" />
                </div>
              </FormCell>
              <FormCell label="Accent color">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={form.accent}
                    onChange={(e) => setForm((f) => ({ ...f, accent: e.target.value }))}
                    className="h-9 w-12 cursor-pointer rounded-lg border border-white/10 bg-transparent"
                    aria-label="Accent color"
                  />
                  <Input value={form.accent} onChange={(e) => setForm((f) => ({ ...f, accent: e.target.value }))} className="rounded-xl border-white/10 bg-white/5 font-mono text-xs" />
                </div>
              </FormCell>
              <FormCell label="Sort order">
                <Input type="number" min={0} value={form.sortOrder} onChange={(e) => setForm((f) => ({ ...f, sortOrder: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" />
              </FormCell>

              {/* images */}
              <FormCell label="Main image (cutout)" full hint="upload a product photo with a clean background">
                <ImageUploadField value={form.image} onChange={(v) => setForm((f) => ({ ...f, image: v }))} />
              </FormCell>
              <FormCell label="Secondary image URL" full>
                <Input value={form.imageAlt} onChange={(e) => setForm((f) => ({ ...f, imageAlt: e.target.value }))} placeholder="/products/…/alt.png" className="rounded-xl border-white/10 bg-white/5 font-mono text-xs" />
              </FormCell>
              <FormCell label="3D label texture URL" full hint="rectangular label image for the 3D bottle">
                <Input value={form.label3d} onChange={(e) => setForm((f) => ({ ...f, label3d: e.target.value }))} placeholder="/products/…/label.webp" className="rounded-xl border-white/10 bg-white/5 font-mono text-xs" />
              </FormCell>

              <FormCell label="On-the-pack specs" full hint="one per line — printed text from real packaging only">
                <Textarea rows={4} value={form.specs} onChange={(e) => setForm((f) => ({ ...f, specs: e.target.value }))} className="resize-none rounded-xl border-white/10 bg-white/5 text-xs" />
              </FormCell>
              <FormCell label="Packaging note" full>
                <Input value={form.packaging} onChange={(e) => setForm((f) => ({ ...f, packaging: e.target.value }))} className="rounded-xl border-white/10 bg-white/5" />
              </FormCell>

              <div className="flex items-center justify-between rounded-xl glass px-4 py-3 sm:col-span-2">
                <div>
                  <Label className="text-xs font-semibold">Featured</Label>
                  <p className="mt-0.5 text-[0.65rem] text-muted-foreground">Highlighted in the storefront</p>
                </div>
                <Switch checked={form.featured} onCheckedChange={(v) => setForm((f) => ({ ...f, featured: v }))} />
              </div>
              <div className="flex items-center justify-between rounded-xl glass px-4 py-3 sm:col-span-2">
                <div>
                  <Label className="text-xs font-semibold">Visible in shop</Label>
                  <p className="mt-0.5 text-[0.65rem] text-muted-foreground">Hidden products stay editable but don't appear on the site</p>
                </div>
                <Switch checked={form.active} onCheckedChange={(v) => setForm((f) => ({ ...f, active: v }))} />
              </div>

              <div className="flex justify-end gap-2 sm:col-span-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => (setCreating(false), setEditing(null))}
                  className="rounded-xl border-white/10 bg-white/5"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={!valid || save.isPending}
                  className="rounded-xl bg-primary px-6 font-semibold text-primary-foreground hover:bg-emerald-500"
                >
                  {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : editing ? "Save changes" : "Create product"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* delete confirm */}
      <AlertDialog open={Boolean(deleteTarget)} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <AlertDialogContent className="rounded-2xl border-white/10 bg-[#0b0f16]/95 backdrop-blur-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{deleteTarget?.name}”?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the product and its link from past order items. This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl border-white/10 bg-white/5">Keep product</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTarget && remove.mutate(deleteTarget.id)}
              className="rounded-xl bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function FormCell({
  label,
  hint,
  full,
  children,
}: {
  label: string;
  hint?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", full && "sm:col-span-2")}>
      <Label className="text-xs font-medium text-muted-foreground">
        {label}
        {hint && <span className="ml-1.5 normal-case text-[0.6rem] text-muted-foreground/60">· {hint}</span>}
      </Label>
      {children}
    </div>
  );
}

function ImageUploadField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);

  const upload = async (file: File) => {
    if (file.size > 8 * 1024 * 1024) {
      toast({ title: "Image too large", description: "Please use an image under 8MB", variant: "destructive" });
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      onChange(data.path);
      toast({ title: "Image uploaded", description: data.path });
    } catch (e) {
      toast({ title: "Upload failed", description: (e as Error).message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="relative flex h-24 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/20 bg-white/[0.03] transition-colors hover:border-primary/50">
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          aria-label="Upload product image"
        />
        {value ? (
          <span className="relative h-full w-full">
            <Image src={value} alt="Product preview" fill sizes="96px" className="object-contain p-1.5" />
          </span>
        ) : uploading ? (
          <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
        ) : (
          <Upload className="h-5 w-5 text-muted-foreground" aria-hidden />
        )}
      </label>
      <div className="flex-1 min-w-[200px]">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/products/… or upload →"
          className="rounded-xl border-white/10 bg-white/5 font-mono text-xs"
        />
        <p className="mt-1.5 text-[0.62rem] text-muted-foreground/70">
          PNG with transparent background looks best. Max 8MB, auto-converted to WebP.
        </p>
      </div>
      {value && (
        <button
          onClick={() => onChange("")}
          className="rounded-lg p-2 text-muted-foreground hover:bg-red-500/15 hover:text-red-400"
          aria-label="Clear image"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
