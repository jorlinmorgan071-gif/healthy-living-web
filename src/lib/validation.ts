import { z } from "zod";

const kenyanPhone = /^(?:\+?254|0)(?:7|1)\d{8}$/;

export function normalizePhone(input: string): string | null {
  const cleaned = input.replace(/[\s\-()]/g, "");
  if (!kenyanPhone.test(cleaned)) return null;
  let local = cleaned;
  if (local.startsWith("+254")) local = "0" + local.slice(4);
  else if (local.startsWith("254")) local = "0" + local.slice(3);
  return local;
}

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z.string().trim().refine((v) => normalizePhone(v) !== null, "Enter a valid Kenyan phone number, e.g. 0712 345 678"),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  location: z.string().trim().min(3, "Where should we deliver?").max(200),
  instructions: z.string().trim().max(500).optional().or(z.literal("")),
  paymentMethod: z.enum(["mpesa", "cod"]),
  items: z
    .array(z.object({ slug: z.string().min(1), quantity: z.number().int().min(1).max(100) }))
    .min(1, "Your cart is empty"),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  contact: z.string().trim().min(5, "How can we reach you?").max(160),
  message: z.string().trim().min(5, "Please write your message").max(2000),
});

export const adminLoginSchema = z.object({
  username: z.string().trim().min(1).max(80),
  password: z.string().min(1).max(200),
});

export const productSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/, "Slug: lowercase letters, numbers, dashes"),
  name: z.string().trim().min(2).max(160),
  category: z.enum(["body", "hair", "skincare", "lips", "sun", "hygiene"]),
  variant: z.string().trim().max(120).optional().nullable(),
  tagline: z.string().trim().max(160).optional().nullable(),
  description: z.string().trim().min(10).max(3000),
  price: z.number().int().min(1).max(1000000),
  size: z.string().trim().max(80).optional().nullable(),
  image: z.string().trim().min(1),
  imageAlt: z.string().trim().optional().nullable(),
  poster: z.string().trim().optional().nullable(),
  label3d: z.string().trim().optional().nullable(),
  shape: z.enum(["bottle", "tube", "jar", "pack"]).default("bottle"),
  capColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#F4F3EF"),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#18B77A"),
  specs: z.array(z.string().trim().max(300)).max(20).optional(),
  packaging: z.string().trim().max(600).optional().nullable(),
  stock: z.number().int().min(0).max(100000).default(50),
  badge: z.string().trim().max(40).optional().nullable(),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(999).default(0),
});

export const orderUpdateSchema = z.object({
  status: z.enum(["new", "confirmed", "processing", "delivered", "cancelled"]).optional(),
  paymentStatus: z.enum(["pending", "processing", "paid", "failed", "manual"]).optional(),
});

export const settingsSchema = z.object({
  whatsapp_number: z.string().trim().max(20).optional(),
  store_email: z.string().trim().email().max(160).optional(),
  store_location: z.string().trim().max(160).optional(),
  delivery_fee: z.number().int().min(0).max(100000).optional(),
  delivery_note: z.string().trim().max(300).optional(),
  allow_cod: z.boolean().optional(),
  allow_mpesa: z.boolean().optional(),
});

export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z.string().min(8, "Use at least 8 characters").max(200),
});
