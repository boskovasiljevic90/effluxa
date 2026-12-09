"use client";

import { useState } from "react";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 14px",
  borderRadius: "10px",
  border: "1px solid rgba(148,163,184,0.35)",
  background: "rgba(255,255,255,0.05)",
  color: "#f8fafc",
  fontSize: "15px",
};

export default function PartnerApplyPage() {
  const [firmName, setFirmName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/partners/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firmName, contactName, email, password, logoUrl, termsAccepted: terms }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(payload.error || "Could not create the partner account.");
        return;
      }
      window.location.href = "/partner";
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 24px 70px" }}>
        <PublicHeader />
        <div style={{ marginTop: "48px" }}>
          <div className="eyebrow" style={{ color: "#c7d2fe" }}>White-label partner account</div>
          <h1 style={{ fontSize: "40px", lineHeight: 1.1, fontWeight: 950, letterSpacing: "-1.4px", marginTop: "12px" }}>
            Create your partner workspace
          </h1>
          <p style={{ marginTop: "12px", color: "#cbd5e1", lineHeight: 1.7 }}>
            Your account is active immediately. You start with zero credits; request or buy a credit pack to run your
            first client review. Reports are generated under your firm name.
          </p>

          <form onSubmit={submit} style={{ marginTop: "28px", display: "grid", gap: "14px" }}>
            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", color: "#cbd5e1" }}>Firm name</label>
              <input value={firmName} onChange={(e) => setFirmName(e.target.value)} style={inputStyle} placeholder="e.g. Smith & Co Accountants" required />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", color: "#cbd5e1" }}>Your name</label>
              <input value={contactName} onChange={(e) => setContactName(e.target.value)} style={inputStyle} placeholder="e.g. Jane Smith" />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", color: "#cbd5e1" }}>Work email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} placeholder="you@firm.com" required />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", color: "#cbd5e1" }}>Password (8+ characters)</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} required minLength={8} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", color: "#cbd5e1" }}>Logo URL (optional)</label>
              <input value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} style={inputStyle} placeholder="https://firm.com/logo.png" />
            </div>
            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#94a3b8", fontSize: "14px" }}>
              <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} style={{ marginTop: "3px" }} />
              <span>
                I accept the <Link href="/terms" style={{ color: "#93c5fd" }}>Terms of Service</Link> and{" "}
                <Link href="/privacy" style={{ color: "#93c5fd" }}>Privacy Policy</Link>, and I understand the report is a
                screening review, not an audit opinion.
              </span>
            </label>

            {error ? <div className="instant-error">{error}</div> : null}

            <button type="submit" className="primary-button" disabled={loading} style={{ padding: "16px 22px", marginTop: "6px" }}>
              {loading ? "Creating workspace…" : "Create partner workspace"}
            </button>
          </form>

          <p style={{ marginTop: "16px", color: "#64748b", fontSize: "13px" }}>
            Already have an account? <Link href="/login" style={{ color: "#93c5fd" }}>Log in</Link> and open{" "}
            <Link href="/partner" style={{ color: "#93c5fd" }}>/partner</Link>.
          </p>
        </div>
      </section>
      <PublicFooter />
    </main>
  );
}
