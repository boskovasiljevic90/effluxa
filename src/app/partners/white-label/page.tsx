import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { PARTNER_PACKS } from "@/lib/partner";

export const metadata: Metadata = {
  title: "White-label client reviews for accounting firms | Effluxa",
  description:
    "Run financial leakage reviews on client files under your own brand. You bill the client, we deliver the evidence-linked report the same day. No setup, no software for your team to learn.",
  alternates: { canonical: "https://www.effluxa.com/partners/white-label" },
};

const steps: Array<[string, string]> = [
  ["1. Upload the client file", "One PDF, CSV, XLSX or XLS export. No integration, no client login, nothing to install."],
  ["2. We return the review", "A ranked, evidence-linked report generated under your firm name, usually within the hour."],
  ["3. You bill the client", "Send the report as your own service. Typical firm pricing is €199-399 per review."],
];

export default function WhiteLabelPage() {
  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1020px", margin: "0 auto", padding: "32px 24px 70px" }}>
        <PublicHeader />

        <div style={{ maxWidth: "820px", marginTop: "52px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>White-label partner programme</div>
          <h1 className="landing-hero-title" style={{ marginTop: "14px", fontSize: "48px", lineHeight: 1.06, letterSpacing: "-1.8px", fontWeight: 950 }}>
            A new billable service, under your firm&apos;s name
          </h1>
          <p style={{ marginTop: "18px", fontSize: "19px", lineHeight: 1.65, color: "#cbd5e1" }}>
            Upload a client&apos;s AP file, expense export or management pack. We return a ranked leakage review with the
            evidence behind every finding, branded with your firm. Your client never sees Effluxa marketing, and your team
            has nothing to learn.
          </p>
        </div>

        <div className="home-tools" style={{ marginTop: "30px" }}>
          {steps.map(([title, body]) => (
            <div key={title} className="home-tool-card" style={{ cursor: "default" }}>
              <div className="home-tool-title">{title}</div>
              <p>{body}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "26px", display: "grid", gap: "18px", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
          <div>
            <div className="eyebrow" style={{ color: "#c7d2fe" }}>The report your client receives</div>
            <a href="/partners/partner-kit.pdf" style={{ display: "block", marginTop: "12px", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(148,163,184,0.28)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/partner-report-preview.jpg" alt="White-label report under a partner firm name" style={{ display: "block", width: "100%", height: "auto" }} loading="lazy" />
            </a>
          </div>
          <div>
            <div className="eyebrow" style={{ color: "#c7d2fe" }}>A review in 40 seconds</div>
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
            <a href="/partners/partner-kit.pdf" className="instant-ghost" style={{ marginTop: "14px" }}>Download the partner kit (PDF)</a>
          </div>
        </div>

        <div className="dash-card" style={{ marginTop: "26px", background: "rgba(37,99,235,0.10)", border: "1px solid rgba(129,140,248,0.45)" }}>
          <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", alignItems: "center" }}>
            <div>
              <div className="eyebrow" style={{ color: "#c7d2fe" }}>Start with one file</div>
              <h2 style={{ fontSize: "26px", fontWeight: 950, marginTop: "10px" }}>Request a free sample review</h2>
              <p style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.7 }}>
                No account, no card, no call. Tell us your firm and the client file you want tested; we reply with a secure
                upload link and return the review under your firm name, usually the same working day.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "16px", alignItems: "center" }}>
                <Link href="/contact?source=partner_pilot" className="primary-button" style={{ display: "inline-flex", padding: "14px 20px" }}>
                  Request a free sample review
                </Link>
                <Link href="/partners/apply" className="instant-ghost">Create a partner workspace</Link>
                <a href="https://www.effluxa.com/share/e9e60440d79f4cb8ad2b2ca4" className="instant-ghost">See a sample white-label client report</a>
                <a href="/partners/partner-brief.pdf" className="instant-ghost">Partner brief (PDF, one page)</a>
              </div>
            </div>
            <ul style={{ color: "#cbd5e1", lineHeight: 1.9, paddingLeft: "20px", fontSize: "14.5px" }}>
              <li>One client file is enough to judge it.</li>
              <li>Your firm name on the report, not ours.</li>
              <li>You keep the client relationship and the billing.</li>
              <li>If it is not useful, tell us and we stop there.</li>
            </ul>
          </div>
        </div>

        <div className="dash-card" style={{ marginTop: "26px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 950 }}>Credit packs</h2>
          <p style={{ marginTop: "8px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Pay per review, not per month. Credits never expire. Typical firm billing is €199-399 per client review, so one
            review usually covers the next three credits.
          </p>
          <div className="home-tools" style={{ marginTop: "18px" }}>
            {PARTNER_PACKS.map((pack) => (
              <div key={pack.id} className="home-tool-card" style={{ cursor: "default" }}>
                <div className="home-tool-title">{pack.label}</div>
                <p>€{Math.round(pack.priceEur / pack.reviews)} per client review.</p>
                <div style={{ fontWeight: 900, fontSize: "22px", color: "#f8fafc" }}>€{pack.priceEur}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "20px" }}>
            <Link href="/partners/apply" className="instant-ghost">Create partner workspace</Link>
            <Link href="/partners" className="instant-ghost">Referral programme instead</Link>
          </div>
        </div>

        <div className="dash-card" style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 950 }}>What you should know before joining</h2>
          <ul style={{ marginTop: "12px", paddingLeft: "20px", color: "#cbd5e1", lineHeight: 1.8 }}>
            <li>The report is a screening review with evidence, not an audit opinion or tax advice. Your firm remains responsible for the client relationship.</li>
            <li>Each review uses one credit. Files are processed only for the review and are not used to train models.</li>
            <li>You can upload the client&apos;s file yourself; the client does not need an account.</li>
            <li>We do not contact your client. All communication stays with your firm.</li>
          </ul>
        </div>
      </section>
      <PublicFooter />
    </main>
  );
}
