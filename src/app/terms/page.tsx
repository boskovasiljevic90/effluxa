import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

export default function TermsPage() {
  return (
    <div className="public-dark-page" style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a" }}>
      <PublicHeader />
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 40px" }}>
        <Link href="/" style={{ color: "#60a5fa" }}>← Back to Effluxa</Link>

        <h1 style={{ fontSize: "44px", marginTop: "40px", marginBottom: "12px" }}>
          Terms of Service
        </h1>

        <p style={{ color: "#64748b", marginBottom: "24px" }}>Last updated: 19 August 2026</p>

        <div className="audit-card" style={{ lineHeight: 1.8 }}>
          <p>
            Effluxa is a product by NeedAIHelp. Effluxa provides AI-generated financial leakage audit reports
            for informational purposes.
          </p>

          <h2 style={{ marginTop: "30px" }}>No Financial Advice</h2>
          <p>
            Effluxa reports are not financial, legal, accounting, investment, or tax advice.
            Users should consult qualified professionals before making financial decisions.
          </p>

          <h2 style={{ marginTop: "30px" }}>User Responsibility</h2>
          <p>
            Users are responsible for ensuring that uploaded documents are accurate and that they have
            permission to upload and process them.
          </p>

          <h2 style={{ marginTop: "30px" }}>Payments</h2>
          <p>
            Full AI audit unlocks are one-time digital purchases. Pro and Agency are recurring subscriptions
            billed monthly or annually according to the plan selected at checkout. Payment processing is handled
            by Paddle. You can manage payment details and subscriptions from the Billing area in your account.
          </p>

          <h2 style={{ marginTop: "30px" }}>Subscription Cancellation</h2>
          <p>
            You may cancel a Pro or Agency subscription through the Paddle billing portal. Cancellation stops
            future renewals; access normally remains available through the current paid billing period.
            Refund requests are reviewed based on the circumstances and applicable consumer rules.
          </p>

          <h2 style={{ marginTop: "30px" }}>Account Deletion</h2>
          <p>
            You may delete your Effluxa account from Account Settings after cancelling any active paid
            subscription. Account deletion is permanent for data held in Effluxa. Paddle may retain billing
            records required for transaction, tax, fraud-prevention, or legal purposes.
          </p>

          <h2 style={{ marginTop: "30px" }}>Limitations</h2>
          <p>
            AI-generated reports may contain errors or incomplete interpretations. Effluxa does not guarantee
            specific savings or financial outcomes.
          </p>

          <h2 style={{ marginTop: "30px" }}>Contact</h2>
          <p>
            For support, contact: support@effluxa.com
          </p>
        </div>
      </div>
          <PublicFooter />
    </div>
  );
}
