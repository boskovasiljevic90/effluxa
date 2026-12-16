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

const CONSENT_EVENT = "effluxa-consent-changed";

export default function AnalyticsScripts() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    // Internal-traffic opt-out without GA admin access:
    //   visit any page once with ?analytics=off (or ?analytics=on to clear).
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
      setReady(true);
      setConsent(false);
      return;
    }
    setConsent(localStorage.getItem("effluxa_cookie_consent") === "accepted");
    setReady(true);

    function onConsent(event: Event) {
      const accepted = (event as CustomEvent<string>).detail === "accepted";
      setConsent(accepted);
      if (accepted && window.gtag) {
        window.gtag("consent", "update", {
          ad_storage: "granted",
          ad_user_data: "granted",
          ad_personalization: "granted",
          analytics_storage: "granted",
        });
        // The landing page_view was sent while consent was denied (cookieless).
        // Send it again once granted so the visit is attributed to the session.
        window.gtag("event", "page_view", {
          page_location: window.location.href,
          page_path: window.location.pathname,
          page_title: document.title,
        });
      }
    }
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  if (!ready) return null;

  const optedOut = !consent && document.cookie.split(";").some((part) => part.trim() === "effluxa_analytics_optout=1");
  if (optedOut) return null;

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
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'denied',
                wait_for_update: 800
              });
              gtag('js', new Date());
              ${consent ? "gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });" : ""}
              gtag('config', '${gaId}', {
                anonymize_ip: true,
                send_page_view: false
              });
            `}
          </Script>
        </>
      )}

      {clarityId && consent && (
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
