"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
    clarity?: (...args: any[]) => void;
  }
}

export default function AnalyticsScripts() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Internal-traffic opt-out without GA admin access:
    //   visit any page once with ?analytics=off (or ?analytics=on to clear).
    // Stored in a first-party cookie so it sticks for this browser.
    try {
      const params = new URLSearchParams(window.location.search);
      const flag = params.get("analytics");
      if (flag === "off") {
        document.cookie = "effluxa_analytics_optout=1; path=/; max-age=31536000; samesite=lax";
      } else if (flag === "on") {
        document.cookie = "effluxa_analytics_optout=; path=/; max-age=0; samesite=lax";
      }
    } catch {
      // ignore
    }
    const optedOut = document.cookie.split(";").some((part) => part.trim() === "effluxa_analytics_optout=1");
    if (optedOut) {
      setEnabled(false);
      return;
    }
    setEnabled(localStorage.getItem("effluxa_cookie_consent") === "accepted");
  }, []);

  if (!enabled) return null;

  return (
    <>
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />

          <Script id="effluxa-ga4" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${gaId}', {
                anonymize_ip: true,
                send_page_view: false
              });
            `}
          </Script>
        </>
      )}

      {clarityId && (
        <Script id="effluxa-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityId}");
          `}
        </Script>
      )}
    </>
  );
}
