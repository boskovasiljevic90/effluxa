import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { PARTNER_PACKS } from "@/lib/partner";
import { getUiLocale } from "@/lib/locale.server";
import type { AppLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "White-label client reviews for accounting firms | Effluxa",
  description:
    "Run financial leakage reviews on client files under your own brand. You bill the client, we deliver the evidence-linked report the same day. No setup, no software for your team to learn.",
  alternates: { canonical: "https://www.effluxa.com/partners/white-label" },
  openGraph: {
    title: "White-label client reviews for accounting firms",
    description: "Run financial leakage reviews on client files under your own brand. You bill the client, we deliver the evidence-linked report the same day. No setup, no software for your team to learn.",
    url: "https://www.effluxa.com/partners/white-label",
    siteName: "Effluxa",
    locale: "en_US",
    type: "website",
  },
};

type Copy = {
  eyebrow: string;
  title: string;
  lead: string;
  steps: Array<[string, string]>;
  reportEyebrow: string;
  videoEyebrow: string;
  downloadKit: string;
  startEyebrow: string;
  startTitle: string;
  startBody: string;
  sampleCta: string;
  createWorkspace: string;
  seeSample: string;
  brief: string;
  bullets: string[];
  packsTitle: string;
  packsBody: string;
  perReview: string;
  referral: string;
  knowTitle: string;
  know: string[];
};

const COPY: Record<AppLocale, Copy> = {
  en: {
    eyebrow: "White-label partner programme",
    title: "A new billable service, under your firm's name",
    lead:
      "Upload a client's AP file, expense export or management pack. We return a ranked leakage review with the evidence behind every finding, branded with your firm. Your client never sees Effluxa marketing, and your team has nothing to learn.",
    steps: [
      ["1. Upload the client file", "One PDF, CSV, XLSX or XLS export. No integration, no client login, nothing to install."],
      ["2. We return the review", "A ranked, evidence-linked report generated under your firm name, usually within the hour."],
      ["3. You bill the client", "Send the report as your own service. Typical firm pricing is €199-399 per review."],
    ],
    reportEyebrow: "The report your client receives",
    videoEyebrow: "A review in 40 seconds",
    downloadKit: "Download the partner kit (PDF)",
    startEyebrow: "Start with one file",
    startTitle: "Request a free sample review",
    startBody:
      "No account, no card, no call. Tell us your firm and the client file you want tested; we reply with a secure upload link and return the review under your firm name, usually the same working day.",
    sampleCta: "Request a free sample review",
    createWorkspace: "Create a partner workspace",
    seeSample: "See a sample white-label client report",
    brief: "Partner brief (PDF, one page)",
    bullets: [
      "One client file is enough to judge it.",
      "Your firm name on the report, not ours.",
      "You keep the client relationship and the billing.",
      "If it is not useful, tell us and we stop there.",
    ],
    packsTitle: "Credit packs",
    packsBody:
      "Pay per review, not per month. Credits never expire. Typical firm billing is €199-399 per client review, so one review usually covers the next three credits.",
    perReview: "per client review",
    referral: "Referral programme instead",
    knowTitle: "What you should know before joining",
    know: [
      "The report is a screening review with evidence, not an audit opinion or tax advice. Your firm remains responsible for the client relationship.",
      "Each review uses one credit. Files are processed only for the review and are not used to train models.",
      "You can upload the client's file yourself; the client does not need an account.",
      "We do not contact your client. All communication stays with your firm.",
    ],
  },
  de: {
    eyebrow: "White-Label-Partnerprogramm",
    title: "Eine neue abrechenbare Leistung, unter dem Namen Ihrer Kanzlei",
    lead:
      "Laden Sie die Kreditorendatei, den Spesenexport oder das Management-Paket eines Mandanten hoch. Sie erhalten eine sortierte Prüfung auf Finanzleckagen mit Belegen zu jedem Befund, gebrandet mit Ihrer Kanzlei. Ihr Mandant sieht keine Effluxa-Werbung, und Ihr Team muss nichts lernen.",
    steps: [
      ["1. Mandantendatei hochladen", "Eine PDF-, CSV-, XLSX- oder XLS-Datei. Keine Integration, kein Mandanten-Login, keine Installation."],
      ["2. Wir liefern die Prüfung", "Ein sortierter, belegter Bericht unter Ihrem Kanzleinamen, meist innerhalb einer Stunde."],
      ["3. Sie stellen die Rechnung", "Versenden Sie den Bericht als Ihre eigene Leistung. Übliche Kanzleihonorare: 199–399 € pro Prüfung."],
    ],
    reportEyebrow: "Der Bericht, den Ihr Mandant erhält",
    videoEyebrow: "Eine Prüfung in 40 Sekunden",
    downloadKit: "Partner-Kit herunterladen (PDF)",
    startEyebrow: "Mit einer Datei starten",
    startTitle: "Kostenlose Beispielprüfung anfragen",
    startBody:
      "Kein Konto, keine Karte, kein Telefonat. Nennen Sie uns Ihre Kanzlei und die gewünschte Mandantendatei; wir senden einen sicheren Upload-Link und liefern die Prüfung unter Ihrem Kanzleinamen, meist am selben Werktag.",
    sampleCta: "Kostenlose Beispielprüfung anfragen",
    createWorkspace: "Partner-Arbeitsbereich anlegen",
    seeSample: "Beispiel eines White-Label-Berichts ansehen",
    brief: "Partner-Brief (PDF, eine Seite)",
    bullets: [
      "Eine Mandantendatei genügt zur Beurteilung.",
      "Ihr Kanzleiname auf dem Bericht, nicht unserer.",
      "Die Mandantenbeziehung und die Rechnung bleiben bei Ihnen.",
      "Wenn es nicht nützlich ist, sagen Sie es und wir hören auf.",
    ],
    packsTitle: "Credit-Pakete",
    packsBody:
      "Pro Prüfung zahlen, nicht pro Monat. Credits verfallen nicht. Übliche Kanzleihonorare liegen bei 199–399 € pro Mandantenprüfung, eine Prüfung deckt damit meist die nächsten drei Credits.",
    perReview: "pro Mandantenprüfung",
    referral: "Stattdessen Empfehlungsprogramm",
    knowTitle: "Was Sie vor dem Beitritt wissen sollten",
    know: [
      "Der Bericht ist eine Screening-Prüfung mit Belegen, kein Prüfungsurteil und keine Steuerberatung. Die Mandantenbeziehung bleibt bei Ihrer Kanzlei.",
      "Jede Prüfung verbraucht einen Credit. Dateien werden nur für die Prüfung verarbeitet und nicht zum Training von Modellen verwendet.",
      "Sie laden die Mandantendatei selbst hoch; der Mandant braucht kein Konto.",
      "Wir kontaktieren Ihren Mandanten nicht. Die gesamte Kommunikation bleibt bei Ihrer Kanzlei.",
    ],
  },
  nl: {
    eyebrow: "White-label-partnerprogramma",
    title: "Een nieuwe factureerbare dienst, onder de naam van uw kantoor",
    lead:
      "Upload het crediteurenbestand, de declaratie-export of het managementrapport van een klant. U krijgt een gerangschikte controle op financiële lekken met bewijs bij elke bevinding, gebrand met uw kantoor. Uw klant ziet geen Effluxa-marketing en uw team hoeft niets te leren.",
    steps: [
      ["1. Klantbestand uploaden", "Eén PDF-, CSV-, XLSX- of XLS-bestand. Geen koppeling, geen klantlogin, niets te installeren."],
      ["2. Wij leveren de controle", "Een gerangschikt, onderbouwd rapport onder uw kantoornaam, meestal binnen een uur."],
      ["3. U factureert de klant", "Stuur het rapport als uw eigen dienst. Gebruikelijke kantoortarieven: € 199-399 per controle."],
    ],
    reportEyebrow: "Het rapport dat uw klant ontvangt",
    videoEyebrow: "Een controle in 40 seconden",
    downloadKit: "Partnerkit downloaden (PDF)",
    startEyebrow: "Begin met één bestand",
    startTitle: "Vraag een gratis voorbeeldcontrole aan",
    startBody:
      "Geen account, geen kaart, geen gesprek. Noem uw kantoor en het klantbestand dat u wilt testen; wij sturen een beveiligde uploadlink en leveren de controle onder uw kantoornaam, meestal dezelfde werkdag.",
    sampleCta: "Gratis voorbeeldcontrole aanvragen",
    createWorkspace: "Partnerwerkruimte aanmaken",
    seeSample: "Voorbeeld van een white-label rapport bekijken",
    brief: "Partnerbrief (PDF, één pagina)",
    bullets: [
      "Eén klantbestand is genoeg om het te beoordelen.",
      "Uw kantoornaam op het rapport, niet de onze.",
      "De klantrelatie en de facturatie blijven bij u.",
      "Is het niet nuttig, zeg het en wij stoppen daar.",
    ],
    packsTitle: "Creditpakketten",
    packsBody:
      "Betaal per controle, niet per maand. Credits verlopen niet. Gebruikelijke kantoortarieven liggen op € 199-399 per klantcontrole, één controle dekt daarmee meestal de volgende drie credits.",
    perReview: "per klantcontrole",
    referral: "Liever het verwijzingsprogramma",
    knowTitle: "Wat u moet weten voordat u meedoet",
    know: [
      "Het rapport is een screening met bewijs, geen controleverklaring en geen fiscaal advies. De klantrelatie blijft bij uw kantoor.",
      "Elke controle gebruikt één credit. Bestanden worden alleen voor de controle verwerkt en niet gebruikt om modellen te trainen.",
      "U uploadt het klantbestand zelf; de klant heeft geen account nodig.",
      "Wij nemen geen contact op met uw klant. Alle communicatie blijft bij uw kantoor.",
    ],
  },
};

export default function WhiteLabelPage() {
  const locale = getUiLocale();
  const copy = COPY[locale];

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1020px", margin: "0 auto", padding: "32px 24px 70px" }}>
        <PublicHeader locale={locale} />

        <div style={{ maxWidth: "820px", marginTop: "52px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>{copy.eyebrow}</div>
          <h1 className="landing-hero-title" style={{ marginTop: "14px", fontSize: "48px", lineHeight: 1.06, letterSpacing: "-1.8px", fontWeight: 950 }}>
            {copy.title}
          </h1>
          <p style={{ marginTop: "18px", fontSize: "19px", lineHeight: 1.65, color: "#cbd5e1" }}>{copy.lead}</p>
        </div>

        <div className="home-tools" style={{ marginTop: "30px" }}>
          {copy.steps.map(([title, body]) => (
            <div key={title} className="home-tool-card" style={{ cursor: "default" }}>
              <div className="home-tool-title">{title}</div>
              <p>{body}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "26px", display: "grid", gap: "18px", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
          <div>
            <div className="eyebrow" style={{ color: "#c7d2fe" }}>{copy.reportEyebrow}</div>
            <a href="/partners/partner-kit.pdf" style={{ display: "block", marginTop: "12px", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(148,163,184,0.28)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/partner-report-preview.jpg" alt={copy.reportEyebrow} style={{ display: "block", width: "100%", height: "auto" }} loading="lazy" />
            </a>
          </div>
          <div>
            <div className="eyebrow" style={{ color: "#c7d2fe" }}>{copy.videoEyebrow}</div>
            <video
              controls
              muted
              loop
              playsInline
              poster="/video/effluxa-demo-poster.jpg"
              style={{ display: "block", marginTop: "12px", width: "100%", borderRadius: "16px", border: "1px solid rgba(148,163,184,0.28)", background: "#0f172a" }}
            >
              <source src="/video/effluxa-demo.mp4" type="video/mp4" />
            </video>
            <a href="/partners/partner-kit.pdf" className="instant-ghost" style={{ marginTop: "14px" }}>{copy.downloadKit}</a>
          </div>
        </div>

        <div className="dash-card" style={{ marginTop: "26px", background: "rgba(37,99,235,0.10)", border: "1px solid rgba(129,140,248,0.45)" }}>
          <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", alignItems: "center" }}>
            <div>
              <div className="eyebrow" style={{ color: "#c7d2fe" }}>{copy.startEyebrow}</div>
              <h2 style={{ fontSize: "26px", fontWeight: 950, marginTop: "10px" }}>{copy.startTitle}</h2>
              <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>{copy.startBody}</p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "16px", alignItems: "center" }}>
                <Link href="/contact?source=partner_pilot" className="primary-button" style={{ display: "inline-flex", padding: "14px 20px" }}>
                  {copy.sampleCta}
                </Link>
                <Link href="/partners/apply" className="instant-ghost">{copy.createWorkspace}</Link>
                <a href="https://www.effluxa.com/share/e9e60440d79f4cb8ad2b2ca4" className="instant-ghost">{copy.seeSample}</a>
                <a href="/partners/partner-brief.pdf" className="instant-ghost">{copy.brief}</a>
              </div>
            </div>
            <ul style={{ color: "#cbd5e1", lineHeight: 1.9, paddingLeft: "20px", fontSize: "14.5px" }}>
              {copy.bullets.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>

        <div className="dash-card" style={{ marginTop: "26px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 950 }}>{copy.packsTitle}</h2>
          <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.7 }}>{copy.packsBody}</p>
          <div className="home-tools" style={{ marginTop: "18px" }}>
            {PARTNER_PACKS.map((pack) => (
              <div key={pack.id} className="home-tool-card" style={{ cursor: "default" }}>
                <div className="home-tool-title">{pack.label}</div>
                <p>€{Math.round(pack.priceEur / pack.reviews)} {copy.perReview}.</p>
                <div style={{ fontWeight: 900, fontSize: "22px", color: "#f8fafc" }}>€{pack.priceEur}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "20px" }}>
            <Link href="/partners/apply" className="instant-ghost">{copy.createWorkspace}</Link>
            <Link href="/partners" className="instant-ghost">{copy.referral}</Link>
          </div>
        </div>

        <div className="dash-card" style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>{copy.knowTitle}</h2>
          <ul style={{ marginTop: "12px", paddingLeft: "20px", color: "#cbd5e1", lineHeight: 1.8 }}>
            {copy.know.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
      <PublicFooter locale={locale} />
    </main>
  );
}
