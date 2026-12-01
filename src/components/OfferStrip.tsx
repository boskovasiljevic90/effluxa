import Link from "next/link";

type OfferStripProps = {
  variant?: "pricing" | "instant";
};

/**
 * Time-boxed launch offer. The discount code must exist in Paddle as a 100%
 * discount on the Full AI Audit with an end date of 8 December.
 */
export default function OfferStrip({ variant = "pricing" }: OfferStripProps) {
  return (
    <div
      style={{
        marginTop: "28px",
        padding: "18px 22px",
        borderRadius: "16px",
        border: "1px solid rgba(129,140,248,0.45)",
        background: "linear-gradient(135deg, rgba(37,99,235,0.18), rgba(124,58,237,0.16))",
        display: "flex",
        gap: "18px",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "left",
      }}
    >
      <div style={{ maxWidth: "640px" }}>
        <div style={{ fontWeight: 900, fontSize: "16px", color: "#f8fafc" }}>
          Until 8 December: the first full audit is free
        </div>
        <p style={{ marginTop: "6px", color: "#cbd5e1", lineHeight: 1.6, fontSize: "14px" }}>
          One file, the complete report with evidence for every finding. Use code{" "}
          <strong style={{ color: "#f8fafc" }}>FIRSTFREE</strong> at checkout, or reply to any Effluxa email
          with one redacted file and the report comes back the same working day.
        </p>
      </div>
      <Link
        href={variant === "instant" ? "/instant" : "/instant?utm_source=pricing&utm_medium=owned&utm_campaign=launch_offer"}
        className="instant-ghost"
        style={{ whiteSpace: "nowrap" }}
      >
        Start the free check
      </Link>
    </div>
  );
}
