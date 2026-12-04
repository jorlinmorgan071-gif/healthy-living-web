export type Category = "body" | "hair" | "skincare" | "lips" | "sun" | "hygiene";

export interface ProductSpec {
  id: string;
  slug: string;
  name: string;
  category: Category;
  variant: string | null;
  tagline: string | null;
  description: string;
  price: number;
  size: string | null;
  image: string;
  imageAlt: string | null;
  poster: string | null;
  label3d: string | null;
  shape: "bottle" | "tube" | "jar" | "pack";
  capColor: string;
  accent: string;
  specs: string[];
  packaging: string | null;
  stock: number;
  badge: string | null;
  featured: boolean;
  active: boolean;
  sortOrder: number;
}

export interface CartLine {
  slug: string;
  name: string;
  price: number;
  image: string;
  variant: string | null;
  size: string | null;
  quantity: number;
  stock: number;
}

export interface CheckoutPayload {
  customerName: string;
  phone: string;
  email?: string;
  location: string;
  instructions?: string;
  paymentMethod: "mpesa" | "cod";
  items: { slug: string; quantity: number }[];
}

export interface OrderResult {
  orderNumber: string;
  customerName: string;
  phone: string;
  location: string;
  email: string | null;
  instructions: string | null;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  channel: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: { name: string; unitPrice: number; quantity: number; image: string | null }[];
  createdAt: string;
  whatsappUrl?: string | null;
  mpesa?: { demo: boolean; ok: boolean; message?: string } | null;
}

export interface PublicSettings {
  whatsappNumber: string;
  storeEmail: string;
  storeLocation: string;
  deliveryFee: number;
  deliveryNote: string;
  allowCod: boolean;
  allowMpesa: boolean;
  mpesaConfigured: boolean;
  heroHeadline: string;
  heroSub: string;
}

export const CATEGORIES: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "skincare", label: "Skincare" },
  { value: "hair", label: "Hair Care" },
  { value: "body", label: "Body Care" },
  { value: "hygiene", label: "Hygiene" },
  { value: "sun", label: "Sun Protection" },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  body: "Body Care",
  hair: "Hair Care",
  skincare: "Skincare",
  lips: "Lip Care",
  sun: "Sun Protection",
  hygiene: "Hygiene",
};

export const ORDER_STATUSES = ["new", "confirmed", "processing", "delivered", "cancelled"] as const;
export const PAYMENT_STATUSES = ["pending", "processing", "paid", "failed", "manual"] as const;
