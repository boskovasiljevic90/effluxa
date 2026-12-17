import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { RESOURCE_CONTENT } from "./content";

export const metadata: Metadata = {
  title: "Financial Leakage Audit Guides | Effluxa",
  description:
    "Evidence-first guides to financial leakage audits, duplicate invoices, accounts payable controls, duplicate payment software and white-label client reviews.",
  alternates: {
    canonical: "https://www.effluxa.com/resources",
  },
  openGraph: {
    title: "Financial Leakage Audit Guides | Effluxa",
    description:
      "Use the financial files you already have to review common leakage and control problems with a clear, conservative workflow.",
    url: "https://www.effluxa.com/resources",
    siteName: "Effluxa",
    type: "website",
  },
};

export default function ResourcesPage() {
  const resources = Object.values(RESOURCE_CONTENT);

  return (
    <main className="public-dark-page" style={{ minHeight: "100vh", background: "#0b1020", color: "#f8fafc" }}>
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px 90px" }}>
        <PublicHeader />

        <div style={{ maxWidth: "820px", marginTop: "70px" }}>
          <div className="eyebrow">Effluxa resources</div>
          <h1 style={{ marginTop: "14px", fontSize: "64px", lineHeight: 1, letterSpacing: "-3px", fontWeight: 950 }} className="landing-hero-title">
            Practical guides for finding financial leakage.
          </h1>
          <p style={{ marginTop: "24px", fontSize: "21px", lineHeight: 1.7, color: "#e2e8f0", maxWidth: "760px" }}>
            Start with the evidence you already have. These guides explain what to compare, what can be misleading and how to turn a possible issue into a reviewable control action — for your own business or across a client portfolio.
          </p>
        </div>

        <div style={{ marginTop: "54px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "20px" }}>
          {resources.map((resource) => (
            <article key={resource.slug} style={{ background: "rgba(255,255,255,0.055)", border: "1px solid rgba(148,163,184,0.2)", borderRadius: "24px", padding: "28px", boxShadow: "0 20px 50px rgba(2,6,23,0.22)" }}>
              <div className="eyebrow">{resource.eyebrow}</div>
              <h2 style={{ marginTop: "14px", fontSize: "27px", lineHeight: 1.15, fontWeight: 900 }}>{resource.title}</h2>
              <p style={{ marginTop: "14px", color: "#e2e8f0", lineHeight: 1.7 }}>{resource.description}</p>
              <Link href={`/resources/${resource.slug}`} style={{ display: "inline-block", marginTop: "22px", color: "#93c5fd", fontWeight: 850 }}>
                Read the guide →
              </Link>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "56px", padding: "30px", borderRadius: "24px", background: "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(124,58,237,0.18))", border: "1px solid rgba(129,140,248,0.36)", textAlign: "center" }}>
          <h2 style={{ fontSize: "30px", fontWeight: 950 }}>Ready to test a real file?</h2>
          <p style={{ marginTop: "10px", color: "#e2e8f0", lineHeight: 1.7 }}>
            Use a safe invoice batch, expense export or statement and review the evidence before taking action.
          </p>
          <Link href="/sample-audit?utm_source=resource_hub&utm_medium=owned&utm_campaign=organic_content&utm_content=resource_hub_sample">
            <button className="primary-button" style={{ marginTop: "22px", padding: "15px 24px" }}>
              View a sample audit
            </button>
          </Link>
          <Link href="/signup?utm_source=resource_hub&utm_medium=owned&utm_campaign=organic_content&utm_content=resource_hub_start" style={{ display: "inline-block", marginLeft: "12px" }}>
            <button className="primary-button" style={{ marginTop: "22px", padding: "15px 24px", background: "rgba(255,255,255,0.055)", color: "#f8fafc", border: "1px solid rgba(148,163,184,0.28)" }}>
              Start free
            </button>
          </Link>
          <Link href="/for-accounting-firms?utm_source=resource_hub&utm_medium=owned&utm_campaign=partner_channel&utm_content=resource_hub_partner" style={{ display: "inline-block", marginLeft: "12px" }}>
            <button className="primary-button" style={{ marginTop: "22px", padding: "15px 24px", background: "rgba(79,70,229,0.72)", color: "#ffffff", border: "1px solid rgba(165,180,252,0.32)" }}>
              For accounting firms
            </button>
          </Link>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
