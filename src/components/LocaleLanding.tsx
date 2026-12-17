import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { DISPLAY_PRICE, eur } from "@/lib/pricingDisplay";
import LocaleHtmlLang from "@/components/LocaleHtmlLang";

export type LocaleContent = {
  lang: string;
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  sampleLabel: string;
  heroNote: string;
  videoCaption: string;
  videoSrc: string;
  videoPoster?: string;
  sampleHref?: string;
  reportImage?: string;
  facts: Array<[string, string]>;
  howTitle: string;
  steps: Array<[string, string]>;
  toolsTitle: string;
  toolsLead: string;
  tools: Array<[string, string, string]>;
  pricingTitle: string;
  pricingLead: string;
  freeTitle: string;
  freeBody: string;
  freeCta: string;
  plans: Array<[string, string, string, string]>;
  pricingNote: string;
  partnerTitle: string;
  partnerBody: string;
  partnerCta: string;
  guides?: { title: string; links: Array<[string, string]> };
  faqTitle: string;
  faq: Array<[string, string]>;
  disclaimer: string;
};

export default function LocaleLanding({ content }: { content: LocaleContent }) {
  const price = (value: number) => `€${value.toLocaleString("en-GB")}`;

  return (
    <>
      <LocaleHtmlLang lang={content.lang} />
      <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
        <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px 70px" }}>
          <PublicHeader locale={content.lang === "de" ? "de" : content.lang === "nl" ? "nl" : "en"} />

          <div style={{ marginTop: "62px", maxWidth: "980px" }}>
            <div
              style={{
                display: "inline-flex",
                padding: "10px 18px",
                borderRadius: "999px",
                background: "#ecfeff",
                color: "#155e75",
                fontWeight: 800,
                border: "1px solid #a5f3fc",
              }}
            >
              {content.eyebrow}
            </div>

            <h1
              className="landing-hero-title"
              style={{ marginTop: "26px", fontSize: "72px", lineHeight: 0.98, letterSpacing: "-3px", fontWeight: 950 }}
            >
              {content.title}
            </h1>

            <p style={{ marginTop: "28px", fontSize: "23px", lineHeight: 1.6, color: "#e2e8f0", maxWidth: "840px" }}>
              {content.lead}
            </p>

            <div style={{ marginTop: "38px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "16px 24px" }}>
                {content.primaryCta}
              </Link>
              <Link href={content.sampleHref || "/sample-audit"} className="instant-ghost">
                {content.secondaryCta}
              </Link>
            </div>

            <p style={{ marginTop: "14px", fontSize: "13.5px", color: "#94a3b8" }}>{content.heroNote}</p>
          </div>

          <div style={{ marginTop: "60px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "16px" }}>
            {content.facts.map(([value, label]) => (
              <div key={label} style={{ border: "1px solid rgba(148,163,184,0.22)", borderRadius: "18px", padding: "22px", background: "rgba(255,255,255,0.045)" }}>
                <div style={{ fontSize: "30px", fontWeight: 950, color: "#f8fafc" }}>{value}</div>
                <div style={{ marginTop: "6px", color: "#cbd5e1", fontSize: "14.5px", lineHeight: 1.55 }}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px 70px" }}>
          <a
            href={content.sampleHref || "/sample-audit"}
            style={{
              display: "block",
              borderRadius: "22px",
              overflow: "hidden",
              border: "1px solid rgba(148,163,184,0.28)",
              boxShadow: "0 40px 90px rgba(2,6,23,0.55)",
              background: "#0f172a",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.reportImage || "/brand/report-preview.jpg"}
              alt={content.secondaryCta}
              style={{ display: "block", width: "100%", height: "auto" }}
              loading="lazy"
            />
          </a>
          <p style={{ marginTop: "14px", textAlign: "center", color: "#94a3b8", fontSize: "13.5px" }}>
            {content.sampleLabel} ·{" "}
            <a href={content.sampleHref || "/sample-audit"} style={{ color: "#93c5fd" }}>{content.secondaryCta}</a>
          </p>

          <div style={{ marginTop: "46px", maxWidth: "900px" }}>
            <video
              controls
              muted
              loop
              playsInline
              poster={content.videoPoster || "/video/effluxa-demo-poster.jpg"}
              style={{ width: "100%", borderRadius: "18px", border: "1px solid rgba(148,163,184,0.28)", background: "#0f172a" }}
            >
              <source src={content.videoSrc} type="video/mp4" />
              <a href={content.sampleHref || "/sample-audit"}>{content.secondaryCta}</a>
            </video>
            <p style={{ marginTop: "12px", color: "#94a3b8", fontSize: "13.5px" }}>{content.videoCaption}</p>
          </div>
        </section>

        <section
          id="how-it-works"
          style={{ background: "rgba(255,255,255,0.035)", borderTop: "1px solid rgba(148,163,184,0.2)", borderBottom: "1px solid rgba(148,163,184,0.2)" }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px" }}>
            <h2 style={{ fontSize: "44px", fontWeight: 950, letterSpacing: "-1.5px", textAlign: "center" }}>{content.howTitle}</h2>
            <div style={{ marginTop: "48px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "22px" }}>
              {content.steps.map(([title, body], index) => (
                <div key={title} style={{ border: "1px solid rgba(148,163,184,0.2)", borderRadius: "22px", padding: "30px", background: "rgba(255,255,255,0.055)" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#111a35", color: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 950 }}>
                    {index + 1}
                  </div>
                  <h3 style={{ marginTop: "20px", fontSize: "22px", fontWeight: 900 }}>{title}</h3>
                  <p style={{ marginTop: "10px", color: "#e2e8f0", lineHeight: 1.7 }}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ borderTop: "1px solid rgba(148,163,184,0.2)" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "70px 24px" }}>
            <h2 style={{ fontSize: "36px", fontWeight: 950, letterSpacing: "-1px" }}>{content.toolsTitle}</h2>
            <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7, maxWidth: "760px" }}>{content.toolsLead}</p>
            <div className="home-tools" style={{ marginTop: "26px" }}>
              {content.tools.map(([title, body, href]) => (
                <Link key={title} href={href} className="home-tool-card">
                  <div className="home-tool-title">{title}</div>
                  <p>{body}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 24px" }}>
          <h2 style={{ fontSize: "44px", fontWeight: 950, letterSpacing: "-1.5px" }}>{content.pricingTitle}</h2>
          <p style={{ marginTop: "12px", color: "#cbd5e1", lineHeight: 1.7, maxWidth: "780px" }}>{content.pricingLead}</p>

          <div className="dash-card" style={{ marginTop: "24px", background: "rgba(37,99,235,0.10)", border: "1px solid rgba(129,140,248,0.45)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "18px", flexWrap: "wrap", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "22px", fontWeight: 950 }}>{content.freeTitle}</h3>
                <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.65, maxWidth: "620px" }}>{content.freeBody}</p>
              </div>
              <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "14px 20px" }}>
                {content.freeCta}
              </Link>
            </div>
          </div>

          <div style={{ marginTop: "22px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "18px" }}>
            {content.plans.map(([name, price, cadence, points]) => (
              <div key={name} style={{ border: "1px solid rgba(148,163,184,0.22)", borderRadius: "20px", padding: "26px", background: "rgba(255,255,255,0.045)" }}>
                <div style={{ fontWeight: 900, fontSize: "18px" }}>{name}</div>
                <div style={{ marginTop: "10px", fontSize: "34px", fontWeight: 950, letterSpacing: "-1px" }}>{price}</div>
                <div style={{ marginTop: "4px", color: "#94a3b8", fontSize: "14px" }}>{cadence}</div>
                <p style={{ marginTop: "12px", color: "#cbd5e1", lineHeight: 1.7, fontSize: "14.5px" }}>{points}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "16px", fontSize: "13.5px", color: "#94a3b8" }}>{content.pricingNote}</p>
        </section>

        <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 70px" }}>
          <div className="dash-card" style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.22), rgba(124,58,237,0.18))", border: "1px solid rgba(129,140,248,0.45)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ maxWidth: "720px" }}>
                <h2 style={{ fontSize: "28px", fontWeight: 950 }}>{content.partnerTitle}</h2>
                <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>{content.partnerBody}</p>
              </div>
              <Link href="/partners/white-label" className="primary-button" style={{ display: "inline-flex", padding: "14px 20px" }}>
                {content.partnerCta}
              </Link>
            </div>
          </div>
        </section>

        <section style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 24px 80px" }}>
          {content.guides ? (
            <div style={{ marginTop: "40px", padding: "26px", borderRadius: "20px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.2)" }}>
              <h2 style={{ fontSize: "24px", fontWeight: 950 }}>{content.guides.title}</h2>
              <div style={{ marginTop: "12px", display: "grid", gap: "8px" }}>
                {content.guides.links.map(([label, href]) => (
                  <Link key={href} href={href} style={{ color: "#93c5fd", fontWeight: 700 }}>{label} →</Link>
                ))}
              </div>
            </div>
          ) : null}

          <h2 style={{ fontSize: "34px", fontWeight: 950, letterSpacing: "-1px" }}>{content.faqTitle}</h2>
          <div style={{ marginTop: "20px", display: "grid", gap: "14px" }}>
            {content.faq.map(([question, answer]) => (
              <details key={question} style={{ border: "1px solid rgba(148,163,184,0.22)", borderRadius: "16px", padding: "18px 20px", background: "rgba(255,255,255,0.035)" }}>
                <summary style={{ fontWeight: 800, cursor: "pointer" }}>{question}</summary>
                <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>{answer}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: "26px", color: "#94a3b8", fontSize: "13px", lineHeight: 1.6 }}>{content.disclaimer}</p>
          <p style={{ marginTop: "10px", color: "#94a3b8", fontSize: "13px" }}>
            {content.lang === "de" ? "Preise in Euro. " : "Prijzen in euro. "}
            {eur(DISPLAY_PRICE.fullAudit)} · {eur(DISPLAY_PRICE.proMonthly)} / {price(DISPLAY_PRICE.proAnnual)} · {eur(DISPLAY_PRICE.agencyMonthly)}
          </p>
        </section>

        <PublicFooter locale={content.lang === "de" ? "de" : content.lang === "nl" ? "nl" : "en"} />
      </main>
    </>
  );
}
