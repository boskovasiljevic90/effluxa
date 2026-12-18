import Link from "next/link";
import EffluxaBrand from "@/components/EffluxaBrand";

const FOOTER_COPY = {
  en: {
    whiteLabel: "White-label for firms", tools: "Free tools", duplicate: "Duplicate invoice finder",
    priceCreep: "Price creep checker", overlap: "Software overlap scanner", compare: "Comparisons",
    useCases: "Use cases", security: "Security & DPA", privacy: "Privacy Policy", terms: "Terms of Service",
    contact: "Contact", login: "Login", resources: "Guides", about: "About", press: "Press kit", legalNote: "", stayConnected: "Stay connected", follow: "Follow Effluxa on LinkedIn", socialNote: "Product news, financial insights and practical guidance.",
  },
  de: {
    whiteLabel: "White-Label für Kanzleien", tools: "Kostenlose Werkzeuge", duplicate: "Doppelte Rechnungen finden",
    priceCreep: "Preisentwicklung prüfen", overlap: "Software-Überschneidungen", compare: "Vergleiche",
    useCases: "Anwendungsfälle", security: "Sicherheit & AVV", privacy: "Datenschutz", terms: "AGB",
    contact: "Kontakt", login: "Anmelden", resources: "Leitfäden", about: "Über uns", press: "Presse", legalNote: "Rechtlich verbindlich ist die englische Fassung der Datenschutz- und AGB-Seiten.", stayConnected: "Verbunden bleiben", follow: "Effluxa auf LinkedIn folgen", socialNote: "Produkt-News, Finanzanalysen und praktische Hinweise.",
  },
  nl: {
    whiteLabel: "White-label voor kantoren", tools: "Gratis instrumenten", duplicate: "Dubbele facturen vinden",
    priceCreep: "Prijsontwikkeling controleren", overlap: "Software-overlap", compare: "Vergelijkingen",
    useCases: "Toepassingen", security: "Beveiliging & AVV", privacy: "Privacybeleid", terms: "Voorwaarden",
    contact: "Contact", login: "Inloggen", resources: "Gidsen", about: "Over ons", press: "Perskit", legalNote: "De Engelse versie van de privacy- en voorwaardenpagina's is juridisch bindend.", stayConnected: "Blijf verbonden", follow: "Volg Effluxa op LinkedIn", socialNote: "Productnieuws, financiële inzichten en praktische tips.",
  },
} as const;

export default function PublicFooter({ locale = "en" }: { locale?: keyof typeof FOOTER_COPY }) {
  const copy = FOOTER_COPY[locale] || FOOTER_COPY.en;
  return (
    <footer
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px 24px",
        borderTop: "1px solid rgba(148,163,184,0.18)",
        display: "flex",
        justifyContent: "space-between",
        gap: "20px",
        flexWrap: "wrap",
        color: "#94a3b8",
      }}
    >
      <div>
        <EffluxaBrand className="public-footer-brand" />
        <div>© 2026 Effluxa. AI Financial Leak Audit.</div>
        <div style={{ marginTop: "8px", fontSize: "13px" }}>
          Effluxa is a product by{" "}
          <a href="https://needai.help" target="_blank" rel="noreferrer" style={{ color: "#60a5fa", fontWeight: 800 }}>
            NeedAIHelp
          </a>
          .
        </div>
      </div>

      <div className="public-footer-social">
        <div className="public-footer-social-label">{copy.stayConnected}</div>
        <a
          className="public-footer-linkedin"
          href="https://www.linkedin.com/showcase/effluxa/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.follow}
        >
          <span className="public-footer-linkedin-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="presentation" focusable="false">
              <path d="M6.5 8.25H3.25V20.5H6.5V8.25ZM4.86 3.5C3.83 3.5 3 4.34 3 5.37C3 6.4 3.83 7.24 4.86 7.24C5.89 7.24 6.72 6.4 6.72 5.37C6.72 4.34 5.89 3.5 4.86 3.5ZM20.75 13.48C20.75 9.79 18.79 8.03 16.17 8.03C14.05 8.03 13.1 9.2 12.57 10.02V8.25H9.32V20.5H12.57V14.44C12.57 12.84 12.87 11.29 14.88 11.29C16.86 11.29 16.89 13.13 16.89 14.54V20.5H20.75V13.48Z" />
            </svg>
          </span>
          <span className="public-footer-linkedin-copy">
            <strong>{copy.follow}</strong>
            <span>{copy.socialNote}</span>
          </span>
          <span className="public-footer-linkedin-arrow" aria-hidden="true">↗</span>
        </a>
      </div>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <Link href="/partners/white-label">{copy.whiteLabel}</Link>
        <Link href="/how-it-works">Video tutorial</Link>
        <Link href="/tools">{copy.tools}</Link>
        <Link href="/tools/duplicate-invoice-finder">{copy.duplicate}</Link>
        <Link href="/tools/vendor-price-creep-checker">{copy.priceCreep}</Link>
        <Link href="/tools/software-overlap-scanner">{copy.overlap}</Link>
        <Link href="/resources">{copy.resources}</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/compare">{copy.compare}</Link>
        <Link href="/about">{copy.about}</Link>
        <Link href="/press">{copy.press}</Link>
        <Link href="/use-cases">{copy.useCases}</Link>
        <Link href="/security">{copy.security}</Link>
        <Link href="/privacy">{copy.privacy}</Link>
        <Link href="/terms">{copy.terms}</Link>
        <Link href="/de">Deutsch</Link>
        <Link href="/nl">Nederlands</Link>
        <Link href="/contact">{copy.contact}</Link>
        <Link href="/login">{copy.login}</Link>
      </div>

      {copy.legalNote ? (
        <div style={{ width: "100%", marginTop: "18px", fontSize: "12.5px", color: "#64748b", lineHeight: 1.6 }}>
          {copy.legalNote}
        </div>
      ) : null}
    </footer>
  );
}
