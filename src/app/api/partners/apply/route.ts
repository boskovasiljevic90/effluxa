export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { rateLimit } from "@/lib/rateLimit";
import { sendAdminNotificationEmail } from "@/lib/email";

/**
 * Self-serve partner application.
 * Creates a PARTNER account immediately with zero credits: the partner can log in,
 * see the white-label workspace, and request or buy credits. No manual step needed.
 */
export async function POST(req: NextRequest) {
  try {
    const limited = rateLimit({ req, key: "partner_apply", limit: 5, windowMs: 60000 });
    if (limited) return limited;

    const body = await req.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const firmName = typeof body?.firmName === "string" ? body.firmName.trim() : "";
    const contactName = typeof body?.contactName === "string" ? body.contactName.trim() : "";
    const logoUrl = typeof body?.logoUrl === "string" ? body.logoUrl.trim() : "";
    const termsAccepted = body?.termsAccepted === true;

    if (!email || !email.includes("@") || email.length > 254) {
      return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
    }
    if (!password || password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
    }
    if (!firmName || firmName.length < 2 || firmName.length > 120) {
      return NextResponse.json({ error: "Firm name is required." }, { status: 400 });
    }
    if (!termsAccepted) {
      return NextResponse.json({ error: "You must accept the Terms of Service and Privacy Policy." }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Log in and request partner access from your account page." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: "PARTNER",
        partnerActive: true,
        partnerName: firmName,
        partnerCredits: 0,
        partnerLogoUrl: logoUrl || null,
        companyName: firmName,
        partnerNotes: contactName ? `Contact: ${contactName}` : null,
      },
      select: { id: true, email: true, role: true },
    });

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: "7d" });

    await sendAdminNotificationEmail({
      subject: `Partner application: ${firmName}`,
      body: `A new white-label partner account was created automatically.\n\nFirm: ${firmName}\nContact: ${contactName || "not provided"}\nEmail: ${email}\nCredits: 0 (they must request or buy a credit pack)\n\nOpen /partner after logging in to see their workspace.`,
    }).catch(() => {});

    const response = NextResponse.json({ success: true, partner: true });
    response.cookies.set("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return response;
  } catch (error) {
    console.error("partner apply error", error);
    return NextResponse.json({ error: "Could not create the partner account. Please try again." }, { status: 500 });
  }
}
