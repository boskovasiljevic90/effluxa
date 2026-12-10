import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { getUiLocale } from "@/lib/locale.server";

export const metadata: Metadata = {
  title: "Video tutorial — in production | Effluxa",
  description: "The Effluxa video tutorial is being re-recorded with scene-accurate highlights and narration. It is not published yet.",
  robots: { index: false, follow: false },
};

const COPY = {
  en: {
    eyebrow: "Video tutorial",
    title: "The tutorial is being re-recorded.",
    body: "We are rebuilding the walkthrough so that every screen matches the sentence being spoken, with accurate highlights and a slower, clearer voice. It will be published here once each scene passes review.",
    meanwhile: "In the meantime you can use the product directly:",
    links: [
      ["Run a free check on one file", "/instant"],
      ["Open the sample report", "/sample-audit"],
      ["See pricing and plans", "/#pricing"],
      ["Partner programme", "/partners/white-label"],
    ],
    note: "No account is needed for the first check.",
  },
  de: {
    eyebrow: "Video-Tutorial",
    title: "Das Tutorial wird neu aufgenommen.",
    body: "Wir bauen den Durchlauf neu, damit jede Szene genau zu dem Satz passt, der gesprochen wird — mit präzisen Markierungen und einer ruhigeren, klareren Stimme. Es wird hier veröffentlicht, sobald jede Szene geprüft ist.",
    meanwhile: "Bis dahin können Sie das Produkt direkt nutzen:",
    links: [
      ["Kostenlose Prüfung für eine Datei", "/instant"],
      ["Beispielbericht ansehen", "/de/sample-audit"],
      ["Preise und Tarife", "/#pricing"],
      ["Partnerprogramm", "/partners/white-label"],
    ],
    note: "Für die erste Prüfung ist kein Konto nötig.",
  },
  nl: {
    eyebrow: "Video-tutorial",
    title: "De tutorial wordt opnieuw opgenomen.",
    body: "We bouwen de uitleg opnieuw op, zodat elk scherm precies past bij de zin die wordt gesproken — met nauwkeurige markeringen en een rustigere, duidelijkere stem. De tutorial verschijnt hier zodra elke scène is beoordeeld.",
    meanwhile: "In de tussentijd kunt u het product direct gebruiken:",
    links: [
      ["Gratis controle op één bestand", "/instant"],
      ["Voorbeeldrapport bekijken", "/nl/sample-audit"],
      ["Prijzen en plannen", "/#pricing"],
      ["Partnerprogramma", "/partners/white-label"],
    ],
    note: "Voor de eerste controle is geen account nodig.",
  },
} as const;

export default function HowItWorksPage() {
  const locale = getUiLocale();
  const copy = COPY[locale];

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 24px 90px" }}>
        <PublicHeader locale={locale} />
        <div style={{ marginTop: "64px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>{copy.eyebrow}</div>
          <h1 style={{ marginTop: "14px", fontSize: "48px", lineHeight: 1.05, letterSpacing: "-1.8px", fontWeight: 950 }}>
            {copy.title}
          </h1>
          <p style={{ marginTop: "18px", fontSize: "19px", lineHeight: 1.7, color: "#cbd5e1" }}>{copy.body}</p>
          <p style={{ marginTop: "34px", fontWeight: 800 }}>{copy.meanwhile}</p>
          <ul style={{ marginTop: "14px", paddingLeft: "20px", lineHeight: 2, color: "#cbd5e1" }}>
            {copy.links.map(([label, href]) => (
              <li key={href}><Link href={href} style={{ color: "#93c5fd" }}>{label}</Link></li>
            ))}
          </ul>
          <p style={{ marginTop: "24px", color: "#94a3b8", fontSize: "13.5px" }}>{copy.note}</p>
        </div>
        <PublicFooter locale={locale} />
      </section>
    </main>
  );
}
