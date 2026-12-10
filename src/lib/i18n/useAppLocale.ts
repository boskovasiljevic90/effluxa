"use client";

import { useEffect, useState } from "react";
import { normalizeAppLocale, type AppLocale } from "@/lib/i18n";

/**
 * Client-side locale for pages rendered before login (login, signup, reset).
 * Reads the locale cookie set by the switcher, then falls back to the browser
 * language. Starts as English to keep hydration deterministic.
 */
export function useAppLocale(): AppLocale {
  const [locale, setLocale] = useState<AppLocale>("en");

  useEffect(() => {
    const cookie = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith("effluxa_locale="))
      ?.split("=")[1];
    setLocale(normalizeAppLocale(cookie || navigator.language));
  }, []);

  return locale;
}
