import Link from "next/link";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { PARTNER_PACKS } from "@/lib/partner";
import PartnerPackButtons from "./PartnerPackButtons";
import { getUiLocale } from "@/lib/locale.server";
import { t as appT } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Partner workspace | Effluxa",
  robots: { index: false, follow: false },
};

async function getUser() {
  const token = cookies().get("token")?.value;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    return await prisma.user.findUnique({ where: { id: decoded.userId } });
  } catch {
    return null;
  }
}

export default async function PartnerPage() {
  const user = await getUser();
  const locale = getUiLocale((user as { preferredLanguage?: string | null } | null)?.preferredLanguage);
  if (!user) redirect("/login");

  const isPartner = user.role === "PARTNER" && user.partnerActive;

  if (!isPartner) {
    return (
      <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
        <section style={{ maxWidth: "860px", margin: "0 auto", padding: "32px 24px 80px" }}>
          <PublicHeader locale={locale} />
          <div style={{ marginTop: "60px" }}>
            <h1 style={{ fontSize: "40px", fontWeight: 950, letterSpacing: "-1.4px" }}>{appT(locale, "partner.inactive")}</h1>
            <p style={{ marginTop: "16px", color: "#cbd5e1", lineHeight: 1.7 }}>
              White-label partner accounts are enabled manually after a short review. Request access and we will reply
              with the review pack and your credit options.
            </p>
            <Link href="/partners/white-label" className="instant-ghost" style={{ marginTop: "22px" }}>
              {appT(locale, "partner.seeProgramme")}
            </Link>
          </div>
        </section>
        <PublicFooter locale={locale} />
      </main>
    );
  }

  const reviews = await prisma.upload.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 25,
    select: { id: true, fileUrl: true, shareToken: true, createdAt: true, summary: true, client: { select: { name: true } } },
  });

  return (
    <main className="public-dark-page" style={{ background: "#0b1020", color: "#f8fafc", minHeight: "100vh" }}>
      <section style={{ maxWidth: "1060px", margin: "0 auto", padding: "32px 24px 80px" }}>
        <PublicHeader />

        <div style={{ marginTop: "48px", display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
          {user.partnerLogoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.partnerLogoUrl} alt={user.partnerName || "Partner"} style={{ height: "48px", width: "auto", objectFit: "contain", background: "white", borderRadius: "10px", padding: "6px 10px" }} />
          ) : null}
          <div>
            <div className="eyebrow" style={{ color: "#c7d2fe" }}>Partner workspace</div>
            <h1 style={{ fontSize: "38px", fontWeight: 950, letterSpacing: "-1.2px", marginTop: "8px" }}>
              {user.partnerName || user.companyName || "Your firm"}
            </h1>
            <p style={{ marginTop: "8px", color: "#94a3b8" }}>
              Client reviews are generated under your brand. Your client never sees Effluxa marketing.
            </p>
          </div>
        </div>

        <div style={{ marginTop: "30px", display: "grid", gap: "18px", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          <div>
            <div className="eyebrow" style={{ color: "#c7d2fe" }}>{appT(locale, "partner.clientSees")}</div>
            <a href="/brand/partner-report-preview.jpg" style={{ display: "block", marginTop: "12px", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(148,163,184,0.28)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/partner-report-preview.jpg" alt="White-label client report under a partner firm name" style={{ display: "block", width: "100%", height: "auto" }} loading="lazy" />
            </a>
          </div>
          <div>
            <div className="eyebrow" style={{ color: "#c7d2fe" }}>{appT(locale, "partner.howRuns")}</div>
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
            <a href="/partners/partner-kit.pdf" className="instant-ghost" style={{ marginTop: "14px" }}>
              {appT(locale, "partner.downloadKit")}
            </a>
          </div>
        </div>

        <div className="dash-upload-grid" style={{ gap: "16px", marginTop: "30px" }}>
          <div className="dash-card" style={{ background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
            <div className="audit-section-kicker">{appT(locale, "partner.creditsLeft")}</div>
            <div style={{ fontSize: "46px", fontWeight: 950, marginTop: "8px" }}>{user.partnerCredits}</div>
            <p style={{ color: "#94a3b8", marginTop: "6px" }}>{appT(locale, "partner.creditNote")}</p>
            <Link href="/contact?topic=partner-credits" className="instant-ghost" style={{ marginTop: "16px" }}>
              {appT(locale, "partner.requestCredits")}
            </Link>
          </div>

          <div className="dash-card" style={{ background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
            <div className="audit-section-kicker">{appT(locale, "partner.runReview")}</div>
            <p style={{ color: "#cbd5e1", lineHeight: 1.7, marginTop: "10px" }}>
              Upload one client file (PDF, CSV, XLSX). The report is generated automatically and branded with your firm
              name. Share the link with your client; there is no Effluxa signup on their side.
            </p>
            <Link href="/dashboard/upload" className="primary-button" style={{ display: "inline-flex", marginTop: "16px", padding: "14px 20px" }}>
              {appT(locale, "partner.uploadFile")}
            </Link>
          </div>
        </div>

        <div className="dash-card" style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 900 }}>{appT(locale, "partner.recentReviews")}</h2>
          {reviews.length === 0 ? (
            <p style={{ color: "#94a3b8", marginTop: "10px" }}>{appT(locale, "partner.noReviews")}</p>
          ) : (
            <div style={{ display: "grid", gap: "10px", marginTop: "14px" }}>
              {reviews.map((review) => (
                <div key={review.id} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 14px", borderRadius: "12px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(148,163,184,0.14)", flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontWeight: 800 }}>{review.client?.name || review.fileUrl}</div>
                    <div style={{ color: "#94a3b8", fontSize: "13px", marginTop: "4px" }}>{new Date(review.createdAt).toLocaleString()}</div>
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <Link href={`/dashboard/reports/${review.id}`} style={{ color: "#93c5fd", fontWeight: 800, fontSize: "14px" }}>{appT(locale, "partner.openReport")}</Link>
                    {review.shareToken ? (
                      <Link href={`/share/${review.shareToken}`} style={{ color: "#93c5fd", fontWeight: 800, fontSize: "14px" }}>{appT(locale, "partner.clientLink")}</Link>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dash-card" style={{ marginTop: "22px", background: "rgba(255,255,255,0.045)", border: "1px solid rgba(148,163,184,0.18)" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 900 }}>{appT(locale, "partner.packs")}</h2>
          <p style={{ color: "#94a3b8", marginTop: "8px" }}>
            Buy credits by card; they are added to your account automatically after payment. Invoices are available on request.
          </p>
          <PartnerPackButtons packs={PARTNER_PACKS} />
        </div>
      </section>
      <PublicFooter />
    </main>
  );
}
