export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { safeVerifyToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createPaddleCheckoutTransaction, getPaddlePriceId, type PaddlePlan } from "@/lib/paddle";
import { rateLimit } from "@/lib/rateLimit";
import { trackEvent } from "@/lib/events";

const PACKS: Record<string, { plan: PaddlePlan; credits: number; amount: number }> = {
  "5": { plan: "partner_pack_5", credits: 5, amount: 39500 },
  "10": { plan: "partner_pack_10", credits: 10, amount: 75000 },
  "25": { plan: "partner_pack_25", credits: 25, amount: 175000 },
};

export async function POST(req: NextRequest) {
  try {
    const limited = rateLimit({ req, key: "partner_pack_checkout", limit: 10, windowMs: 60000 });
    if (limited) return limited;

    const token = req.cookies.get("token")?.value;
    const decoded = token ? safeVerifyToken(token) : null;
    if (!decoded) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { role: true, partnerActive: true, paddleCustomerId: true },
    });
    if (!user || user.role !== "PARTNER" || !user.partnerActive) {
      return NextResponse.json({ error: "Partner account required." }, { status: 403 });
    }

    const body = await req.json().catch(() => null);
    const pack = String(body?.pack || "");
    const selected = PACKS[pack];
    if (!selected) return NextResponse.json({ error: "Unknown credit pack." }, { status: 400 });

    const priceId = getPaddlePriceId(selected.plan);
    if (!priceId) {
      return NextResponse.json(
        { error: "This credit pack is not available yet. Request an invoice instead.", code: "pack_not_configured" },
        { status: 400 }
      );
    }

    const transaction = await createPaddleCheckoutTransaction({
      priceId,
      customerId: user.paddleCustomerId,
      customData: {
        userId: decoded.userId,
        product: "partner_pack",
        plan: selected.plan,
        credits: selected.credits,
      },
    });

    await trackEvent({
      type: "partner_pack_checkout_created",
      userId: decoded.userId,
      metadata: { transactionId: transaction.id, credits: selected.credits, amount: selected.amount, priceId },
    });

    return NextResponse.json({ url: transaction.checkout?.url, transactionId: transaction.id });
  } catch (error) {
    console.error("PARTNER PACK CHECKOUT ERROR:", error);
    return NextResponse.json({ error: "Could not start checkout. Please try again." }, { status: 500 });
  }
}
