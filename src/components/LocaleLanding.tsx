import Link from "next/link";

export type LocaleContent = {
  lang: string;
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  sampleLabel: string;
  steps: Array<[string, string]>;
  offerTitle: string;
  offerBody: string;
  pricingTitle: string;
  pricingNote: string;
  prices: Array<[string, string, string]>;
  limitsTitle: string;
  limits: string[];
  partnerTitle: string;
  partnerBody: string;
  partnerCta: string;
  footnote: string;
};

export default function LocaleLanding({ content }: { content: LocaleContent }) {
  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "64px 24px 80px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <div style={{ fontSize: "24px", fontWeight: 900, letterSpacing: "-1px" }}>
            Eff<span style={{ color: "#60a5fa" }}>luxa</span>
          </div>
          <div style={{ display: "flex", gap: "14px", fontSize: "14px", color: "#94a3b8" }}>
            <Link href="/" style={{ color: "#93c5fd" }}>English</Link>
            <Link href="/de" style={{ color: "#93c5fd" }}>Deutsch</Link>
            <Link href="/nl" style={{ color: "#93c5fd" }}>Nederlands</Link>
          </div>
        </div>

        <div style={{ marginTop: "56px", maxWidth: "820px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>{content.eyebrow}</div>
          <h1 style={{ marginTop: "16px", fontSize: "54px", lineHeight: 1.04, letterSpacing: "-2px", fontWeight: 950 }}>{content.title}</h1>
          <p style={{ marginTop: "20px", fontSize: "20px", lineHeight: 1.65, color: "#cbd5e1" }}>{content.lead}</p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "26px" }}>
            <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "15px 22px" }}>
              {content.primaryCta}
            </Link>
            <a href="/sample-audit" className="instant-ghost">{content.secondaryCta}</a>
          </div>
          <p style={{ marginTop: "12px", fontSize: "13.5px", color: "#64748b" }}>{content.sampleLabel}</p>
        </div>

        <div className="home-tools" style={{ marginTop: "54px" }}>
          {content.steps.map(([title, body]) => (
            <div key={title} className="home-tool-card" style={{ cursor: "default" }}>
              <div className="home-tool-title">{title}</div>
              <p>{body}</p>
            </div>
          ))}
        </div>

        <div className="dash-card" style={{ marginTop: "26px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 950 }}>{content.offerTitle}</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>{content.offerBody}</p>
          <h3 style={{ marginTop: "24px", fontSize: "18px", fontWeight: 900 }}>{content.pricingTitle}</h3>
          <div className="home-tools" style={{ marginTop: "14px" }}>
            {content.prices.map(([name, price, note]) => (
              <div key={name} className="home-tool-card" style={{ cursor: "default" }}>
                <div className="home-tool-title">{name}</div>
                <div style={{ fontWeight: 900, fontSize: "24px", color: "#f8fafc", marginTop: "6px" }}>{price}</div>
                <p>{note}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "12px", fontSize: "13.5px", color: "#94a3b8" }}>{content.pricingNote}</p>
        </div>

        <div className="dash-card" style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 900 }}>{content.limitsTitle}</h2>
          <ul style={{ marginTop: "10px", paddingLeft: "20px", color: "#cbd5e1", lineHeight: 1.85 }}>
            {content.limits.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>

        <div className="dash-card" style={{ marginTop: "22px", background: "rgba(37,99,235,0.10)", border: "1px solid rgba(129,140,248,0.45)" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>{content.partnerTitle}</h2>
          <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>{content.partnerBody}</p>
          <Link href="/partners/white-label" className="instant-ghost" style={{ marginTop: "16px" }}>{content.partnerCta}</Link>
        </div>

        <p style={{ marginTop: "26px", color: "#64748b", fontSize: "12.5px", lineHeight: 1.6 }}>{content.footnote}</p>
      </section>
    </main>
  );
}
