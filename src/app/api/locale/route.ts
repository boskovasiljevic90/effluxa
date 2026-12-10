export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { isAppLocale, LOCALE_COOKIE } from "@/lib/i18n";

export async function GET(req: NextRequest) {
  const lang = req.nextUrl.searchParams.get("lang");
  const next = req.nextUrl.searchParams.get("next") || "/dashboard";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  const response = NextResponse.redirect(new URL(safeNext, req.url));
  if (isAppLocale(lang)) {
    response.cookies.set(LOCALE_COOKIE, lang, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return response;
}
