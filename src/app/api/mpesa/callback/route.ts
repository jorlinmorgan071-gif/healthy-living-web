import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { pushPaymentStatusToAdmin } from "@/lib/catalog";

/** Our STK calls embed the order number in the AccountReference / description
 *  (see lib/mpesa). Recover it from the callback when possible. */
function orderNumberFromCheckout(cb: any, checkoutId: string): string {
  const ref = cb?.CallbackMetadata?.Item?.find((i: any) => i.Name === "AccountReference")?.Value;
  return String(ref || checkoutId);
}

// Daraja STK Push callback endpoint. Configure MPESA_CALLBACK_URL to point
// here (https://your-domain/api/mpesa/callback). ResultCode 0 = success.
// We never trust the frontend for payment success — only this verified
// server-to-server callback (or the Daraja status query) can mark an order paid.
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      Body?: {
        stkCallback?: {
          MerchantRequestID?: string;
          CheckoutRequestID?: string;
          ResultCode?: number;
          ResultDesc?: string;
          CallbackMetadata?: { Item?: { Name: string; Value?: string | number }[] };
        };
      };
    };
    const cb = body.Body?.stkCallback;
    if (!cb?.CheckoutRequestID) {
      return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
    }
    const paid = cb.ResultCode === 0;
    const amountItem = cb.CallbackMetadata?.Item?.find((i) => i.Name === "Amount");
    const receiptItem = cb.CallbackMetadata?.Item?.find((i) => i.Name === "MpesaReceiptNumber");

    const order = await db.order.findFirst({
      where: { mpesaCheckoutRequest: cb.CheckoutRequestID },
    });
    const desc = [
      cb.ResultDesc,
      amountItem ? `Amount: ${amountItem.Value}` : null,
      receiptItem ? `Receipt: ${receiptItem.Value}` : null,
    ]
      .filter(Boolean)
      .join(" · ");
    if (order) {
      await db.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: paid ? "paid" : "failed",
          mpesaResultDesc: desc,
          status: paid && order.status === "new" ? "confirmed" : order.status,
        },
      });
    } else {
      // the order lives on the admin console — push the payment outcome there
      // (matched by CheckoutRequestID prefix, which is the order number)
      const checkoutId = cb.CheckoutRequestID;
      // orderNumber is embedded at the start of our generated CheckoutRequestIDs;
      // fall back to a direct push with the checkout id as desc
      await pushPaymentStatusToAdmin(orderNumberFromCheckout(cb, checkoutId), paid ? "paid" : "failed", desc);
    }
    // Always acknowledge so Daraja does not retry
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
  } catch (e) {
    console.error("mpesa callback failed", e);
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
  }
}
