"use client";

import { useEffect, useState } from "react";
import { useAppLocale } from "@/lib/i18n/useAppLocale";

const COPY = {
  en: {
    title: "Privacy preferences",
    text: "Effluxa uses analytics to understand product usage and improve the service. With your consent, Google Analytics and Microsoft Clarity set cookies. Without consent, analytics runs in cookieless mode — no cookies and no identifiers.",
    accept: "Accept analytics",
    reject: "Continue without analytics",
    note: "You can change your choice at any time by clearing this site's data.",
  },
  de: {
    title: "Datenschutz-Einstellungen",
    text: "Effluxa nutzt Analysefunktionen, um die Produktnutzung zu verstehen und den Dienst zu verbessern. Mit Ihrer Zustimmung setzen Google Analytics und Microsoft Clarity Cookies. Ohne Zustimmung läuft die Analyse cookielos — ohne Cookies und ohne Kennungen.",
    accept: "Analyse akzeptieren",
    reject: "Ohne Analyse fortfahren",
    note: "Sie können Ihre Wahl jederzeit ändern, indem Sie die Websitedaten in Ihrem Browser löschen.",
  },
  nl: {
    title: "Privacyvoorkeuren",
    text: "Effluxa gebruikt analyse om productgebruik te begrijpen en de dienst te verbeteren. Met uw toestemming plaatsen Google Analytics en Microsoft Clarity cookies. Zonder toestemming werkt analyse cookieloos — geen cookies en geen identificatoren.",
    accept: "Analyse accepteren",
    reject: "Doorgaan zonder analyse",
    note: "U kunt uw keuze altijd wijzigen door de sitegegevens in uw browser te wissen.",
  },
} as const;

export default function CookieConsent() {
  const locale = useAppLocale();
  const copy = COPY[locale];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("effluxa_cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("effluxa_cookie_consent", "accepted");
    window.dispatchEvent(new CustomEvent("effluxa-consent-changed", { detail: "accepted" }));
    setVisible(false);
  }

  function reject() {
    localStorage.setItem("effluxa_cookie_consent", "rejected");
    window.dispatchEvent(new CustomEvent("effluxa-consent-changed", { detail: "rejected" }));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie-consent" role="dialog" aria-modal="false" aria-label={copy.title}>
      <div className="cookie-consent-body">
        <div className="cookie-consent-title">{copy.title}</div>
        <p className="cookie-consent-text">{copy.text}</p>
        <p className="cookie-consent-note">{copy.note}</p>
      </div>
      <div className="cookie-consent-actions">
        <button type="button" className="cookie-consent-accept" onClick={accept}>
          {copy.accept}
        </button>
        <button type="button" className="cookie-consent-reject" onClick={reject}>
          {copy.reject}
        </button>
      </div>
    </div>
  );
}
