import { cookies } from "next/headers";
import { resolveAccountLocale, type AppLocale } from "@/lib/i18n";

/** Server-side UI locale: explicit cookie wins over the account language. */
export function getUiLocale(accountLanguage?: string | null): AppLocale {
  let cookieLocale: string | undefined;
  try {
    cookieLocale = cookies().get("effluxa_locale")?.value;
  } catch {
    cookieLocale = undefined;
  }
  return resolveAccountLocale({ cookieLocale, accountLanguage });
}
