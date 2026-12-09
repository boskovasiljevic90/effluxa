"use client";

import { ExternalLink, Globe2, Loader2 } from "lucide-react";
import { useState } from "react";

type ResearchSource = {
  title: string;
  url: string;
};

type ResearchResult = {
  answer: string;
  companyName: string | null;
  sources: ResearchSource[];
  status: "complete" | "clarification";
};

export default function CompanyResearchButton({
  reportId,
  findingId,
  companyName,
}: {
  reportId: string;
  findingId: string;
  companyName?: string | null;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ResearchResult | null>(null);

  async function research() {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/advisor/company-intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportId,
          findingId,
          companyName: companyName || "",
          query: companyName
            ? `Research public information about ${companyName}. Explain what is relevant to this Effluxa finding.`
            : "Research the company connected to this Effluxa finding using public sources.",
          pathname: window.location.pathname,
          browserLanguage: navigator.language,
          mode: "fast",
        }),
      });
      const payload = await response.json().catch(() => null);

      if (!response.ok || typeof payload?.answer !== "string") {
        throw new Error(payload?.error || "Company research could not be completed.");
      }

      setResult({
        answer: payload.answer,
        companyName: typeof payload.research?.companyName === "string"
          ? payload.research.companyName
          : null,
        sources: Array.isArray(payload.research?.sources)
          ? payload.research.sources.filter(
              (source: ResearchSource) =>
                source && typeof source.url === "string" && /^https?:\/\//i.test(source.url)
            ).slice(0, 8)
          : [],
        status: payload.research?.status === "clarification" ? "clarification" : "complete",
      });
    } catch (researchError) {
      setError(
        researchError instanceof Error
          ? researchError.message
          : "Company research could not be completed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="company-research-wrap">
      <button
        type="button"
        className="company-research-button"
        onClick={() => void research()}
        disabled={loading}
      >
        {loading ? <Loader2 size={15} className="effluxa-advisor-spinner" /> : <Globe2 size={15} />}
        {loading ? "Researching public sources…" : "Research linked company"}
      </button>

      {error && <div className="company-research-error">{error}</div>}

      {result && (
        <div className="company-research-result">
          <div className="company-research-result-title">
            <Globe2 size={15} />
            {result.companyName ? `Public research · ${result.companyName}` : "Public company research"}
          </div>
          <div className="company-research-result-answer">{result.answer}</div>
          {result.sources.length > 0 && (
            <div className="company-research-result-sources">
              {result.sources.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                  <ExternalLink size={12} />
                  <span>{source.title || source.url}</span>
                </a>
              ))}
            </div>
          )}
          <div className="company-research-result-note">
            Public-source context is not proof of fraud or loss. Validate the underlying document and contact controls separately.
          </div>
        </div>
      )}
    </div>
  );
}

