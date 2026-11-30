"use client";

import Link from "next/link";
import { trackClientEvent } from "@/lib/clientAnalytics";

type ShareGrowthCtaProps = {
  variant: "report" | "client_portfolio";
};

const copy = {
  report: {
    source: "shared_report",
    title: "Want the same check on your own files?",
    description:
      "Upload one PDF, CSV or Excel file and get a ranked, evidence-backed preview in about a minute. No account is needed for the first check.",
    event: "shared_report_free_check_clicked",
    secondaryLabel: "Do this for clients",
    secondaryHref: "/partners",
  },
  client_portfolio: {
    source: "shared_client_portfolio",
    title: "See what this would find in your own accounts.",
    description:
      "Run one free check on a file you already have. The report shows the source evidence behind each finding, and what the analysis cannot decide.",
    event: "shared_client_portfolio_free_check_clicked",
    secondaryLabel: "How the audit works",
    secondaryHref: "/methodology",
  },
} as const;

export default function ShareGrowthCta({ variant }: ShareGrowthCtaProps) {
  const content = copy[variant];
  const checkHref = `/instant?utm_source=${content.source}&utm_medium=referral&utm_campaign=shared_financial_audit&utm_content=${variant}`;

  return (
    <section
      aria-labelledby={`${variant}-growth-cta-title`}
      style={{
        marginTop: "28px",
        padding: "28px",
        borderRadius: "22px",
        color: "white",
        background: "linear-gradient(135deg, #172554 0%, #312e81 100%)",
        border: "1px solid rgba(129,140,248,0.5)",
      }}
    >
      <h2 id={`${variant}-growth-cta-title`} style={{ fontSize: "26px", fontWeight: 900 }}>
        {content.title}
      </h2>
      <p style={{ marginTop: "10px", color: "#dbeafe", lineHeight: 1.7 }}>
        {content.description}
      </p>
      <Link
        href={checkHref}
        onClick={() => trackClientEvent(content.event, { acquisition_channel: content.source })}
        style={{
          display: "inline-flex",
          marginTop: "18px",
          padding: "14px 20px",
          borderRadius: "12px",
          background: "white",
          color: "#172554",
          fontWeight: 900,
        }}
      >
        Run a free check
      </Link>

      <Link
        href={content.secondaryHref}
        style={{
          display: "inline-flex",
          marginTop: "12px",
          marginLeft: "14px",
          color: "#c7d2fe",
          fontWeight: 800,
          fontSize: "14px",
        }}
      >
        {content.secondaryLabel}
      </Link>
    </section>
  );
}
