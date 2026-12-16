import type { Metadata } from "next";
import "./globals.css";
import AnalyticsScripts from "@/components/analytics/AnalyticsScripts";
import RoutePageViews from "@/components/analytics/RoutePageViews";
import CookieConsent from "@/components/analytics/CookieConsent";
import ReferralCapture from "@/components/ReferralCapture";
import AcquisitionCapture from "@/components/AcquisitionCapture";
import EffluxaAdvisor from "@/components/EffluxaAdvisorGlobal";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.effluxa.com"),
  title: "Effluxa — AI Financial Leak Audit",
  description:
    "Upload financial files and detect hidden financial leakage, vendor waste, and savings opportunities with AI.",
  keywords: [
    "AI financial audit",
    "financial leakage detection",
    "expense analysis",
    "AI finance tool",
    "vendor audit",
    "cost savings AI",
  ],
  openGraph: {
    title: "Effluxa — AI Financial Leak Audit",
    description:
      "Find hidden financial leakage in minutes with AI-powered financial audits.",
    url: "https://www.effluxa.com",
    siteName: "Effluxa",
    type: "website",
    images: [{ url: "/brand/effluxa-wordmark-light.png", width: 1200, height: 630, alt: "Effluxa — AI Financial Leak Audit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Effluxa — AI Financial Leak Audit",
    description:
      "Upload financial files and discover hidden savings opportunities with AI.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM-readable summary of Effluxa" />
      </head>
      <body>
        <AnalyticsScripts />
        <RoutePageViews />
        <ReferralCapture />
        <AcquisitionCapture />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://www.effluxa.com/#organization",
                name: "Effluxa",
                legalName: "Effluxa (a product by NeedAIHelp)",
                url: "https://www.effluxa.com",
                logo: "https://www.effluxa.com/brand/effluxa-wordmark-light.png",
                description:
                  "Effluxa is an AI financial leak audit that finds duplicate payments, vendor overcharging and wasted spend in accounts payable and management files, with source evidence for every finding.",
                email: "support@effluxa.com",
                founder: { "@type": "Person", name: "Bosko Vasiljevic" },
                parentOrganization: { "@type": "Organization", name: "NeedAIHelp", url: "https://needai.help" },
                sameAs: ["https://www.linkedin.com/showcase/effluxa/", "https://www.linkedin.com/company/effluxa/"],
                address: { "@type": "PostalAddress", addressLocality: "Belgrade", addressCountry: "RS" },
                contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: "support@effluxa.com", availableLanguage: ["English", "German", "Dutch"] }],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://www.effluxa.com/#website",
                name: "Effluxa",
                url: "https://www.effluxa.com",
                inLanguage: ["en", "de", "nl"],
                publisher: { "@id": "https://www.effluxa.com/#organization" },
              },
            ]),
          }}
        />
        {children}
        <EffluxaAdvisor />
        <CookieConsent />
      </body>
    </html>
  );
}
