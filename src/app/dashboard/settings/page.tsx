export const dynamic = "force-dynamic";

import Link from "next/link";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getUiLocale } from "@/lib/locale.server";
import { t as appT } from "@/lib/i18n";
import ChangePasswordForm from "./ChangePasswordForm";
import BillingPortalButton from "./BillingPortalButton";
import BusinessBrandingForm from "./BusinessBrandingForm";
import EmailPreferencesForm from "./EmailPreferencesForm";
import DeleteAccountForm from "./DeleteAccountForm";
import ReferralLinkActions from "./ReferralLinkActions";
import { displayPlanLabel } from "@/lib/planDisplay";
import { hasComplimentaryAgencyAccess, isPermanentAgencyAccount } from "@/lib/complimentaryAccess";
import { getReferralLink } from "@/lib/referrals";
import { getWorkspaceOwner } from "@/lib/workspace";

async function getUser() {
  const token = cookies().get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
    };

    return await prisma.user.findUnique({
      where: { id: decoded.userId },
    });
  } catch {
    return null;
  }
}

export default async function SettingsPage() {
  const user = await getUser();
  const locale = getUiLocale(user?.preferredLanguage);

  if (!user) redirect("/login");

  const workspace = await getWorkspaceOwner(user);
  const hasBusinessAccess = workspace.hasBusinessAccess;
  const complimentaryAgencyAccess = hasComplimentaryAgencyAccess(user);
  const permanentAgencyAccount = isPermanentAgencyAccount(user);
  const displayPlan = hasBusinessAccess
    ? "AGENCY"
    : user.role === "BUSINESS"
      ? "AGENCY INACTIVE"
      : displayPlanLabel(user.role);

  return (
    <>
      <div className="topbar">
        <div>
          <div className="page-title">{appT(locale, "settings.title")}</div>
          <p className="gray" style={{ marginTop: "8px" }}>
            {appT(locale, "settings.subtitle")}
          </p>
        </div>
      </div>

      <div className="report-grid" style={{ marginTop: "0" }}>
        <div className="card">
          <div className="card-title">{appT(locale, "settings.accountEmail")}</div>
          <p className="gray">{user.email}</p>
        </div>

        <div className="card">
          <div className="card-title">{appT(locale, "settings.currentPlan")}</div>
          <div className="metric-value">{displayPlan}</div>

          {complimentaryAgencyAccess && user.complimentaryAgencyAccessUntil && (
            <p className="gray" style={{ marginTop: "12px", lineHeight: 1.7 }}>
              Complimentary partner access active until {new Date(user.complimentaryAgencyAccessUntil).toLocaleDateString()}.
            </p>
          )}

          {permanentAgencyAccount && (
            <p className="gray" style={{ marginTop: "12px", lineHeight: 1.7 }}>
              Permanent free Agency access for the Effluxa support account.
            </p>
          )}

          {hasBusinessAccess && user.role !== "FREE" && user.subscriptionEndDate && (
            <p className="gray" style={{ marginTop: "12px", lineHeight: 1.7 }}>
              Active until {new Date(user.subscriptionEndDate).toLocaleDateString()}.
            </p>
          )}
        </div>

        {user.referralCode && (
          <div className="card full-width">
            <div className="card-title">{appT(locale, "settings.referrals")}</div>
            <p className="gray" style={{ lineHeight: 1.7, marginTop: "10px" }}>
              Share this link with companies that should try Effluxa. Signups from the link are attributed to your partner account for 30 days.
            </p>
            <div
              style={{
                marginTop: "16px",
                padding: "14px 16px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                wordBreak: "break-all",
                color: "#bfdbfe",
              }}
            >
              {getReferralLink(user.referralCode)}
            </div>
            <ReferralLinkActions referralLink={getReferralLink(user.referralCode)} />
            <Link href="/dashboard/partner">
              <button className="primary-button" style={{ marginTop: "14px" }}>
                Open Partner Launchpad
              </button>
            </Link>
          </div>
        )}

        <div className="card">
          <div className="card-title">
            {!hasBusinessAccess && user.role !== "PRO"
              ? "Free Audit Usage"
              : appT(locale, "settings.planUsage", { plan: displayPlan })}
          </div>
          <div className="metric-value">
            {!hasBusinessAccess && user.role !== "PRO"
              ? `${user.weeklyUploadCount}/3`
              : appT(locale, "settings.unlimited")}
          </div>
        </div>

        <div className="card">
          <div className="card-title">{appT(locale, "settings.support")}</div>
          <p className="gray" style={{ lineHeight: 1.7 }}>
            {appT(locale, "settings.supportHelp")}
          </p>

          <Link href="/contact">
            <button className="primary-button" style={{ marginTop: "18px" }}>
              {appT(locale, "settings.contactSupport")}
            </button>
          </Link>
        </div>

        {hasBusinessAccess && (user.role === "BUSINESS" || permanentAgencyAccount) && (
          <div className="card full-width">
            <div className="card-title">{appT(locale, "settings.branding")}</div>
            <p className="gray" style={{ lineHeight: 1.7 }}>
              Customize company name and footer text shown on downloadable audit PDFs.
            </p>
            <BusinessBrandingForm
              defaultCompanyName={user.companyName}
              defaultReportFooter={user.reportFooter}
            />
          </div>
        )}

        {user.role !== "FREE" && user.paddleSubscriptionId && (
          <div className="card full-width">
            <div className="card-title">{appT(locale, "settings.manage")}</div>
            <p className="gray" style={{ lineHeight: 1.7 }}>
              {appT(locale, "settings.billingHelp")}
            </p>
            <BillingPortalButton labels={{ idle: appT(locale, "settings.openBilling"), loading: appT(locale, "settings.opening") }} />
          </div>
        )}

        <div className="card full-width">
          <div className="card-title">{appT(locale, "settings.preferences")}</div>
          <p className="gray">
            {appT(locale, "settings.prefsHelp")}
          </p>

          <EmailPreferencesForm
            defaultMonthlySummary={user.emailMonthlySummary}
            defaultProductUpdates={user.emailProductUpdates}
            defaultAuditReminders={user.emailAuditReminders}
            labels={{
              monthly: appT(locale, "settings.prefsMonthly"),
              reminders: appT(locale, "settings.prefsReminders"),
              updates: appT(locale, "settings.prefsUpdates"),
              save: appT(locale, "settings.save"),
            }}
          />
        </div>

        <div className="card full-width">
          <div className="card-title">{appT(locale, "settings.password")}</div>
          <p className="gray">
            {appT(locale, "settings.passwordHelp")}
          </p>
          <ChangePasswordForm labels={{ idle: appT(locale, "settings.password"), loading: appT(locale, "settings.opening") }} />
        </div>

        <div className="card full-width account-danger-card">
          <div className="card-title">{appT(locale, "settings.delete")}</div>
          <p className="gray" style={{ lineHeight: 1.7 }}>
            You can delete individual reports and clients from their respective pages.
            Use the control below to permanently remove the complete Effluxa account.
          </p>
          <DeleteAccountForm email={user.email} />
        </div>

        <div className="card full-width">
          <div className="card-title">{appT(locale, "settings.legal")}</div>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link href="/privacy">
              <button className="primary-button">{appT(locale, "settings.privacy")}</button>
            </Link>

            <Link href="/terms">
              <button className="primary-button">{appT(locale, "settings.terms")}</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
