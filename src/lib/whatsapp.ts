import type { CartLine, OrderResult } from "@/types";

export function formatKSh(amount: number): string {
  return `KSh ${amount.toLocaleString("en-KE")}`;
}

/**
 * Build a WhatsApp order message from cart lines.
 * Uses the official wa.me link format with the configured business number.
 */
export function buildWhatsAppOrderMessage(
  lines: CartLine[],
  opts: { customerName?: string; orderNumber?: string; location?: string; deliveryFee?: number; storeName?: string } = {}
): string {
  const storeName = opts.storeName ?? "Healthy Living";
  const rows = lines.map(
    (l) => `• ${l.name}${l.variant ? ` (${l.variant})` : ""} — ${l.quantity} × ${formatKSh(l.price)} = ${formatKSh(l.price * l.quantity)}`
  );
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const deliveryFee = opts.deliveryFee ?? 0;
  const total = subtotal + deliveryFee;

  const parts: string[] = [];
  parts.push(`Hello ${storeName}! I would like to place an order:`);
  if (opts.orderNumber) parts.push(`Order ref: ${opts.orderNumber}`);
  if (opts.customerName) parts.push(`Name: ${opts.customerName}`);
  parts.push("", ...rows, "");
  parts.push(`Subtotal: ${formatKSh(subtotal)}`);
  parts.push(`Delivery: ${formatKSh(deliveryFee)}`);
  parts.push(`Total: ${formatKSh(total)}`);
  if (opts.location) parts.push(`Delivery location: ${opts.location}`);
  return parts.join("\n");
}

export function buildWhatsAppEnquiryMessage(productName: string, price: number): string {
  return `Hello Healthy Living! I have a question about ${productName} (${formatKSh(price)}).`;
}

export function buildOrderUrl(number: string, message: string): string {
  const clean = number.replace(/[^\d]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export function whatsappUrlFromOrder(order: OrderResult, whatsappNumber: string): string | null {
  if (!whatsappNumber) return null;
  const rows = order.items.map(
    (i) => `• ${i.name} — ${i.quantity} × ${formatKSh(i.unitPrice)} = ${formatKSh(i.unitPrice * i.quantity)}`
  );
  const msg = [
    `Hello Healthy Living! Order confirmation: ${order.orderNumber}`,
    `Name: ${order.customerName}`,
    "",
    ...rows,
    "",
    `Subtotal: ${formatKSh(order.subtotal)}`,
    `Delivery: ${formatKSh(order.deliveryFee)}`,
    `Total: ${formatKSh(order.total)}`,
    `Delivery location: ${order.location}`,
    `Payment: ${order.paymentMethod === "mpesa" ? "M-Pesa" : "Cash on Delivery"}`,
  ].join("\n");
  return buildOrderUrl(whatsappNumber, msg);
}
