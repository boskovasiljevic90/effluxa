import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

export type SampleCopy = {
  lang: "de" | "nl";
  title: string;
  subtitle: string;
  disclaimer: string;
  stats: Array<[string, string]>;
  summaryTitle: string;
  summaryBody: string;
  findingsTitle: string;
  findings: string[];
  actionsTitle: string;
  actions: string[];
  cta: string;
  ctaNote: string;
};

export default function LocalizedSampleReport({ copy }: { copy: SampleCopy }) {
  return (
    <main className="public-dark-page" style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px 90px" }}>
        <PublicHeader locale={copy.lang} />

        <h1 style={{ fontSize: "52px", marginTop: "56px", fontWeight: 950, letterSpacing: "-2px" }}>{copy.title}</h1>
        <p style={{ marginTop: "14px", color: "#475569", fontSize: "20px", lineHeight: 1.7 }}>{copy.subtitle}</p>

        <div style={{ marginTop: "22px", padding: "18px 20px", borderRadius: "16px", background: "#fffbeb", border: "1px solid #fde68a", color: "#92400e", lineHeight: 1.65 }}>
          <strong>{copy.disclaimer}</strong>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "18px", marginTop: "34px" }}>
          {copy.stats.map(([label, value]) => (
            <div key={label} style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: "22px", padding: "26px" }}>
              <div style={{ color: "#64748b", fontWeight: 800 }}>{label}</div>
              <div style={{ marginTop: "12px", fontSize: "36px", fontWeight: 950 }}>{value}</div>
            </div>
          ))}
        </div>

        <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: "24px", padding: "32px", marginTop: "26px" }}>
          <h2>{copy.summaryTitle}</h2>
          <p style={{ color: "#475569", lineHeight: 1.8, marginTop: "12px" }}>{copy.summaryBody}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "22px", marginTop: "26px" }}>
          <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: "24px", padding: "28px" }}>
            <h2>{copy.findingsTitle}</h2>
            <ul style={{ color: "#475569", lineHeight: 2, marginTop: "8px" }}>
              {copy.findings.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: "24px", padding: "28px" }}>
            <h2>{copy.actionsTitle}</h2>
            <ul style={{ color: "#475569", lineHeight: 2, marginTop: "8px" }}>
              {copy.actions.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>

        <div style={{ marginTop: "30px" }}>
          <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "15px 24px" }}>
            {copy.cta}
          </Link>
          <p style={{ marginTop: "12px", color: "#64748b", fontSize: "14px" }}>{copy.ctaNote}</p>
        </div>

        <PublicFooter locale={copy.lang} />
      </section>
    </main>
  );
}
