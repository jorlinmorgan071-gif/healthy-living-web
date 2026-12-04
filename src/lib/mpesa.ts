// M-Pesa Daraja integration — STK Push (Lipa na M-Pesa Online).
// Credentials are read ONLY from server environment variables; they are never
// sent to the frontend. When credentials are absent the shop runs in a clearly
// labelled development/demo mode and never pretends a payment succeeded.
import { getSettingsMap, mpesaConfigured } from "@/lib/settings";

export interface MpesaResult {
  demo: boolean;
  ok: boolean;
  message?: string;
  checkoutRequestId?: string;
  merchantRequestId?: string;
}

const BASE = process.env.MPESA_ENV === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string | null> {
  const key = process.env.MPESA_CONSUMER_KEY;
  const secret = process.env.MPESA_CONSUMER_SECRET;
  if (!key || !secret) return null;
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.token;

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(`${BASE}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("M-Pesa OAuth failed", res.status);
    return null;
  }
  const data = (await res.json()) as { access_token: string; expires_in: string };
  cachedToken = { token: data.access_token, expiresAt: Date.now() + Number(data.expires_in) * 1000 };
  return data.access_token;
}

function timestamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}` +
    `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`
  );
}

function toSafaricomPhone(local: string): string {
  // 07XXXXXXXX / 01XXXXXXXX -> 2547XXXXXXXX
  const digits = local.replace(/\D/g, "");
  if (digits.startsWith("254")) return digits;
  return `254${digits.slice(1)}`;
}

/**
 * Start an STK Push for an order. Returns a structured result:
 * - demo mode when Daraja credentials are not configured
 * - ok:false with a message when the push fails
 * Never fabricates a successful payment.
 */
export async function startMpesaPayment(opts: {
  orderNumber: string;
  phone: string;
  amount: number;
  orderId: string;
}): Promise<MpesaResult> {
  const settings = await getSettingsMap();
  if ((settings.allow_mpesa ?? "true") !== "true") {
    return { demo: false, ok: false, message: "M-Pesa payments are currently disabled." };
  }
  if (!mpesaConfigured()) {
    return {
      demo: true,
      ok: false,
      message:
        "M-Pesa is running in development/demo mode — Daraja credentials are not configured on the server. Your order has been recorded and payment will be confirmed by the store.",
    };
  }

  const shortcode = process.env.MPESA_SHORTCODE!;
  const passkey = process.env.MPESA_PASSKEY!;
  const ts = timestamp();
  const password = Buffer.from(`${shortcode}${passkey}${ts}`).toString("base64");
  const callbackUrl = process.env.MPESA_CALLBACK_URL
    ? `${process.env.MPESA_CALLBACK_URL.replace(/\/$/, "")}/api/mpesa/callback`
    : null;

  const token = await getAccessToken();
  if (!token) {
    return { demo: false, ok: false, message: "Could not authenticate with M-Pesa. Please try again or use Cash on Delivery." };
  }

  try {
    const res = await fetch(`${BASE}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: ts,
        TransactionType: "CustomerPayBillOnline",
        Amount: opts.amount,
        PartyA: toSafaricomPhone(opts.phone),
        PartyB: shortcode,
        PhoneNumber: toSafaricomPhone(opts.phone),
        CallBackURL: callbackUrl ?? "https://example.com/callback",
        AccountReference: opts.orderNumber,
        TransactionDesc: `Healthy Living order ${opts.orderNumber}`,
      }),
    });
    const data = (await res.json()) as {
      MerchantRequestID?: string;
      CheckoutRequestID?: string;
      ResponseCode?: string;
      ResponseDescription?: string;
      errorMessage?: string;
    };
    if (res.ok && data.ResponseCode === "0" && data.CheckoutRequestID) {
      return {
        demo: false,
        ok: true,
        checkoutRequestId: data.CheckoutRequestID,
        merchantRequestId: data.MerchantRequestID,
        message: data.ResponseDescription ?? "Enter your M-Pesa PIN on the prompt sent to your phone.",
      };
    }
    return {
      demo: false,
      ok: false,
      message: data.errorMessage ?? data.ResponseDescription ?? "M-Pesa could not start the payment request.",
    };
  } catch (e) {
    console.error("STK push failed", e);
    return { demo: false, ok: false, message: "M-Pesa request failed. Please try again or use Cash on Delivery." };
  }
}

/**
 * Query STK status (used when no public callback URL is available).
 */
export async function queryStkStatus(checkoutRequestId: string): Promise<{ ResultCode: string; ResultDesc: string } | null> {
  if (!mpesaConfigured()) return null;
  const token = await getAccessToken();
  if (!token) return null;
  const shortcode = process.env.MPESA_SHORTCODE!;
  const passkey = process.env.MPESA_PASSKEY!;
  const ts = timestamp();
  const password = Buffer.from(`${shortcode}${passkey}${ts}`).toString("base64");
  try {
    const res = await fetch(`${BASE}/mpesa/stkpushquery/v1/query`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: ts,
        CheckoutRequestID: checkoutRequestId,
      }),
    });
    const data = (await res.json()) as { ResultCode?: string; ResultDesc?: string };
    if (data.ResultCode !== undefined) {
      return { ResultCode: data.ResultCode, ResultDesc: data.ResultDesc ?? "" };
    }
    return null;
  } catch {
    return null;
  }
}

export { toSafaricomPhone };
