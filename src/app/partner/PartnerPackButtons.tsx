"use client";

import { useState } from "react";

type Pack = { id: string; label: string; reviews: number; priceEur: number };

export default function PartnerPackButtons({ packs }: { packs: Pack[] }) {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function buy(packId: string) {
    setError("");
    setLoading(packId);
    try {
      const response = await fetch("/api/paddle/partner-pack-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pack: packId.replace("pack_", "") }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.url) {
        setError(payload.error || "Checkout is not available right now. Request an invoice instead.");
        return;
      }
      window.location.href = payload.url;
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div>
      <div className="home-tools" style={{ marginTop: "16px" }}>
        {packs.map((pack) => (
          <div key={pack.id} className="home-tool-card" style={{ cursor: "default" }}>
            <div className="home-tool-title">{pack.label}</div>
            <p>{pack.reviews} client reviews at €{Math.round(pack.priceEur / pack.reviews)} each.</p>
            <div style={{ fontWeight: 900, fontSize: "20px", color: "#f8fafc" }}>€{pack.priceEur}</div>
            <button
              type="button"
              onClick={() => buy(pack.id)}
              disabled={loading === pack.id}
              className="home-tool-link"
              style={{ background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "left" }}
            >
              {loading === pack.id ? "Opening checkout…" : "Buy this pack"}
            </button>
            <a href={"/contact?topic=partner-" + pack.id} className="home-tool-link" style={{ fontSize: "12px", opacity: 0.8 }}>
              or request an invoice
            </a>
          </div>
        ))}
      </div>
      {error ? <div className="instant-error" style={{ marginTop: "12px" }}>{error}</div> : null}
    </div>
  );
}
