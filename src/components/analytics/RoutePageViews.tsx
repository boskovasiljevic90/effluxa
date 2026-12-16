"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

let historyGuardInstalled = false;

/**
 * GA4 enhanced measurement listens to history.pushState / replaceState and sends
 * its own page_view — on Next.js App Router that event arrives one navigation
 * late and duplicates the explicit page_view sent above. Bypass the gtag
 * wrappers with the native history methods (fetched from a throwaway iframe);
 * route changes are still reported by RoutePageViews.
 */
function neutralizeGtagHistory() {
  if (historyGuardInstalled || typeof window === "undefined") return;
  try {
    const frame = document.createElement("iframe");
    frame.style.display = "none";
    document.body.appendChild(frame);
    const win = frame.contentWindow as (Window & typeof globalThis) | null;
    const nativePush = win?.History.prototype.pushState;
    const nativeReplace = win?.History.prototype.replaceState;
    frame.remove();
    if (!nativePush || !nativeReplace) return;
    history.pushState = function (...args: Parameters<History["pushState"]>) {
      return nativePush.apply(history, args as never);
    };
    history.replaceState = function (...args: Parameters<History["replaceState"]>) {
      return nativeReplace.apply(history, args as never);
    };
    historyGuardInstalled = true;
  } catch {
    // Non-fatal: fall back to whatever gtag does.
  }
}

function sendPageView() {
  const fire = () => {
    if (typeof window === "undefined" || !window.gtag) return false;
    window.gtag("event", "page_view", {
      page_location: window.location.href,
      page_path: window.location.pathname,
      page_title: document.title,
    });
    return true;
  };

  if (fire()) {
    window.setTimeout(neutralizeGtagHistory, 1200);
    window.setTimeout(neutralizeGtagHistory, 3500);
    return;
  }

  // gtag is injected after hydration once consent is stored; wait briefly for it.
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (fire()) {
      window.setTimeout(neutralizeGtagHistory, 1200);
      window.setTimeout(neutralizeGtagHistory, 3500);
      window.clearInterval(timer);
      return;
    }
    if (tries > 40) window.clearInterval(timer);
  }, 150);
}

/**
 * Next.js App Router keeps the document alive between route changes, so gtag's
 * default page_view only fires on the first load and the history-based
 * page_view often arrives one navigation late. This sends a page_view with the
 * correct location and title on every client-side route change.
 */
export default function RoutePageViews() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    // First load: wait for gtag (loaded after consent) and send the landing page_view.
    // Route changes: let the App Router commit the new document title first.
    first.current = false;
    const timer = window.setTimeout(sendPageView, 200);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
