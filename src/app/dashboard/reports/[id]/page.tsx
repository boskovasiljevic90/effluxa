export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { getReportBranding } from "@/lib/partner";
import { resolveAccountLocale, t as appT, type AppLocale } from "@/lib/i18n";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import Link from "next/link";
import UpgradeButton from "./UpgradeButton";
import DeleteReportButton from "./DeleteReportButton";
import ShareReportButton from "./ShareReportButton";
import ChangeReportClientForm from "./ChangeReportClientForm";
import InternalNoteForm from "./InternalNoteForm";
import ControlActionPanel from "./ControlActionPanel";
import FindingReview from "./FindingReview";
import CompanyResearchButton from "./CompanyResearchButton";
import { getWorkspaceOwner } from "@/lib/workspace";
import { canAccessFullReport } from "@/lib/access";
import { asCategoryItems, asRiskItems, asTextArray, asVendorItems, displayNumber, getReportQualityReason, isFallbackReport } from "@/lib/reportDisplay";
import { buildFindingTrend, formatRuleFamily } from "@/lib/reportComparison";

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

interface Props {
  params: {
    id: string;
  };
}

export default async function ReportPage({ params }: Props) {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  const workspace = await getWorkspaceOwner(user);
  const reportId = params.id;

  let report = await prisma.upload.findFirst({
    where: {
      id: reportId,
      userId: workspace.owner.id,
    },
    include: {
      client: true,
    },
  });

  if (!report) {
    return <div style={{ padding: "40px" }}>Report not found.</div>;
  }

  const ownerBrandingSource = await prisma.user.findUnique({
    where: { id: workspace.owner.id },
    select: {
      role: true,
      partnerActive: true,
      partnerName: true,
      partnerLogoUrl: true,
      companyName: true,
      reportFooter: true,
    },
  });
  const branding = getReportBranding(ownerBrandingSource, Boolean(workspace.hasBusinessAccess));
  const locale: AppLocale = resolveAccountLocale({
    cookieLocale: cookies().get("effluxa_locale")?.value,
    accountLanguage: (ownerBrandingSource as { preferredLanguage?: string | null } | null)?.preferredLanguage || user?.preferredLanguage,
  });

  const data = report.parsedData as any;
  const isUnlocked = canAccessFullReport({ report, user, workspace });
  const isLimitedDataReport = isFallbackReport(data);
  const reportQualityReason = getReportQualityReason(data);
  const nextAuditClient = workspace.hasBusinessAccess ? report.client : null;
  const nextAuditHref = nextAuditClient
    ? `/dashboard/upload?clientId=${encodeURIComponent(nextAuditClient.id)}&repeat=1`
    : null;
  const nextAuditClientName = nextAuditClient?.name || "this client";

  const quickWins = asTextArray(data?.quick_wins, [
    "No quick wins were detected in the uploaded data.",
  ]);
  const highCostCategories = asCategoryItems(data?.high_cost_categories, [
    {
      category: "No high-cost category detected",
      amount: 0,
      reason: "The uploaded data did not contain enough category detail.",
    },
  ]);
  const duplicatePaymentRisks = asRiskItems(data?.duplicate_payment_risks, [
    {
      item: "No duplicate payment risk confirmed",
      reason: "The uploaded data did not contain enough detail to confirm duplicate payments.",
    },
  ]);
  const cashflowObservations = asTextArray(data?.cashflow_observations, [
    "Cash flow patterns could not be reliably assessed from the uploaded data.",
  ]);
  const keyFindings = asTextArray(data?.key_findings, asTextArray(data?.recommendations, [
    "No key findings were generated from the uploaded data.",
  ]));
  const topVendors = asVendorItems(data?.top_vendors, [
    {
      vendor: "No vendor data available",
      amount: 0,
      reason: "The uploaded data did not contain reliable vendor-level detail.",
    },
  ]);
  const recommendations = asTextArray(data?.recommendations, [
    "No AI recommendations were generated from the uploaded data.",
  ]);
  const anomalies = asRiskItems(data?.anomalies);
  const leakageScore = Math.max(0, Math.min(100, Math.round(displayNumber(data?.leakage_score))));
  const estimatedSavings = Math.max(0, displayNumber(data?.estimated_savings));
  const riskLevel = data?.risk_level || "Insufficient data";
  const confidenceLevel = data?.confidence_level || "Insufficient data";
  const executiveSummary =
    data?.executive_summary ||
    data?.summary ||
    "Effluxa detected financial optimization opportunities in this document.";
  const cfoSummary = data?.cfo_summary || "Insufficient data";
  const isStructuredAudit = data?.analysisVersion === "2.0" || data?.analysisVersion === "3.0";
  const auditMetrics = data?.metrics || {};
  const engineFindings = isStructuredAudit && Array.isArray(data?.findings)
    ? data.findings.filter((finding: any) => finding && typeof finding === "object")
    : [];
  const visibleSavings = isUnlocked ? estimatedSavings : null;
  const visibleRiskLevel = isUnlocked ? riskLevel : "Unlock to view";
  const visibleConfidence = isUnlocked ? confidenceLevel : "Included in full audit";

  const previousClientAudit = report.clientId
    ? await prisma.upload.findFirst({
        where: {
          userId: workspace.owner.id,
          clientId: report.clientId,
          createdAt: {
            lt: report.createdAt,
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      })
    : null;

  const previousData = previousClientAudit?.parsedData as any;
  const currentLeakage = leakageScore;
  const previousLeakage = displayNumber(previousData?.leakage_score);
  const leakagePointChange = previousClientAudit
    ? currentLeakage - previousLeakage
    : 0;
  const leakageImprovement = previousClientAudit
    ? previousLeakage - currentLeakage
    : 0;
  const currentSavings = estimatedSavings;
  const previousSavings = displayNumber(previousData?.estimated_savings);
  const savingsChange = previousClientAudit
    ? currentSavings - previousSavings
    : 0;
  const findingTrend = previousClientAudit
    ? buildFindingTrend(data, previousData)
    : null;

  const clients = workspace.hasBusinessAccess
    ? await prisma.client.findMany({
        where: {
          ownerId: workspace.owner.id,
        },
        orderBy: {
          name: "asc",
        },
        select: {
          id: true,
          name: true,
        },
      })
    : [];

  const controlActions = workspace.hasBusinessAccess && isUnlocked && isStructuredAudit
    ? await prisma.controlAction.findMany({
        where: {
          reportId: report.id,
          workspaceOwnerId: workspace.owner.id,
        },
        orderBy: { updatedAt: "desc" },
        select: {
          id: true,
          findingId: true,
          findingTitle: true,
          findingSeverity: true,
          status: true,
          ownerEmail: true,
          dueDate: true,
          outcomeNote: true,
          quantifiedAmount: true,
          resolvedAmount: true,
          currency: true,
          updatedAt: true,
        },
      })
    : [];

  const findingReviews = isUnlocked && isStructuredAudit
    ? await prisma.findingReview.findMany({
        where: {
          reportId: report.id,
          workspaceOwnerId: workspace.owner.id,
          reviewerUserId: user.id,
        },
        select: {
          findingId: true,
          verdict: true,
          note: true,
        },
      })
    : [];

  const findingReviewsByFindingId = Object.fromEntries(
    findingReviews.map((review) => [review.findingId, review])
  );

  const controlFindingSnapshots = engineFindings.map((finding: any) => ({
    id: String(finding.id || ""),
    title: String(finding.title || "Untitled finding"),
    severity: String(finding.severity || "MEDIUM"),
    category: String(finding.category || "CONTROL_EXCEPTION"),
    ruleId: String(finding.ruleId || ""),
    recommendedAction: String(finding.recommendedAction || "Validate the underlying evidence."),
    evidenceCount: Array.isArray(finding.evidence) ? finding.evidence.length : 0,
    quantifiedAmount:
      typeof finding.quantification?.amount === "number"
        ? finding.quantification.amount
        : null,
    currency: String(finding.quantification?.currency || "EUR"),
  })).filter((finding: any) => finding.id);

  // The engine can return the same rule dozens of times (for example one
  // overtime exception per employee). Group identical findings so the report is
  // a review queue, not a wall of repeating rows.
  const engineFindingsView = (() => {
    const groups = new Map<string, any>();
    for (const finding of engineFindings as any[]) {
      const key = `${String(finding.title || "").toLowerCase()}|${String(finding.severity || "MEDIUM").toUpperCase()}`;
      const amount = Number(finding.quantification?.amount) || 0;
      const existing = groups.get(key);
      if (!existing) {
        groups.set(key, {
          ...finding,
          _count: 1,
          _totalAmount: amount,
          _instances: [finding],
        });
        continue;
      }
      existing._count += 1;
      existing._totalAmount += amount;
      existing._instances.push(finding);
    }
    return Array.from(groups.values());
  })();

  const reportFileName = (() => {
    const data = report.parsedData as any;
    const raw = typeof data?.source_file === "string" ? data.source_file : "";
    const base = raw.split(/[\\/]/).pop()?.trim() || "";
    if (base && !/^(instant|seed):/i.test(base) && base.length <= 64) return base;
    if (report.fileUrl && !/^(instant|seed):/i.test(report.fileUrl)) {
      return report.fileUrl.split(/[\\/]/).pop() || "Financial audit";
    }
    return "Financial audit";
  })();

  return (
    <>
      <div className="audit-report-shell">
        <div className="audit-report-header">
          <div>
            <div className="audit-eyebrow">{appT(locale, "report.eyebrow")}</div>
            <h1 className="audit-report-title">{branding.brandName} AI Financial Leak Audit</h1>
            <div className="audit-report-meta">
              <span>{reportFileName}</span>
              <span>{new Date(report.createdAt).toLocaleString()}</span>
              {report.client && <span>{appT(locale, "report.client")}: {report.client.name}</span>}
            </div>
          </div>

          <div className="audit-report-actions">
            <span className={`audit-status-badge ${isUnlocked ? "is-unlocked" : "is-preview"}`}>
              {isUnlocked ? appT(locale, "report.fullAudit") : appT(locale, "report.preview")}
            </span>
            <DeleteReportButton reportId={report.id} label={appT(locale, "report.delete")} />
          </div>
        </div>

        {workspace.hasBusinessAccess && (
          <>
            <ChangeReportClientForm
              reportId={report.id}
              currentClientId={report.clientId}
              clients={clients}
            />

            {report.internalNote && (
              <div
                style={{
                  marginTop: "18px",
                  padding: "18px",
                  borderRadius: "16px",
                  background: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.18)",
                }}
              >
                <div style={{ fontWeight: 800, marginBottom: "10px" }}>
                  Saved Internal Note
                </div>

                <p className="gray" style={{ lineHeight: 1.7 }}>
                  {report.internalNote}
                </p>
              </div>
            )}

            <InternalNoteForm
              reportId={report.id}
              defaultNote={report.internalNote}
            />
          </>
        )}

        <div className="audit-summary-grid">
          <div className="audit-metric-card audit-metric-score">
            <span>{appT(locale, "report.leakageScore")}</span>
            <strong>{leakageScore}<small>/100</small></strong>
            <p>{appT(locale, "report.leakageScoreHelp")}</p>
          </div>
          <div className="audit-metric-card audit-metric-savings">
            <span>{appT(locale, "report.estimatedSavings")}</span>
            <strong>{visibleSavings === null ? appT(locale, "report.locked") : `€${visibleSavings.toLocaleString()}`}</strong>
            <p>{visibleSavings === null ? appT(locale, "report.unlockToReveal") : appT(locale, "report.conservativeOpportunity")}</p>
          </div>
          <div className="audit-metric-card">
            <span>{appT(locale, "report.riskLevel")}</span>
            <strong>{visibleRiskLevel}</strong>
            <p>{appT(locale, "report.confidence")}: {visibleConfidence}</p>
          </div>
          <div className="audit-metric-card">
            <span>{appT(locale, "report.reportAccess")}</span>
            <strong>{isUnlocked ? appT(locale, "report.full") : appT(locale, "report.preview")}</strong>
            <p>{isUnlocked ? appT(locale, "report.allVisible") : appT(locale, "report.unlockToContinue")}</p>
          </div>
        </div>

        <div className="audit-card audit-summary-card">
          <div className="audit-section-kicker">{appT(locale, "report.executiveOverview")}</div>
          <h2>{appT(locale, "report.whatFound", { brand: branding.brandName })}</h2>
          <p style={{ marginTop: "16px", lineHeight: 1.8 }}>
            {executiveSummary}
          </p>
        </div>

        {workspace.hasBusinessAccess && isUnlocked && isStructuredAudit && (
          <ControlActionPanel
            reportId={report.id}
            findings={controlFindingSnapshots}
            actions={controlActions.map((action) => ({
              ...action,
              dueDate: action.dueDate?.toISOString() || null,
              updatedAt: action.updatedAt.toISOString(),
            }))}
          />
        )}

        {isUnlocked && isStructuredAudit && (
          <div className="audit-card" style={{ marginTop: "28px" }}>
            <div className="audit-section-kicker">{appT(locale, "report.quantifiedMap")}</div>
            <h2>{appT(locale, "report.whatRulesQuantified")}</h2>
            <p className="gray" style={{ marginTop: "10px", lineHeight: 1.7 }}>
              These figures are exposures and review signals. They are not confirmed loss or realised savings.
            </p>
            <div
              style={{
                marginTop: "18px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
                gap: "14px",
              }}
            >
              {[
                [appT(locale, "report.metrics.potentialDuplicate"), auditMetrics.potentialDuplicateExposure],
                [appT(locale, "report.metrics.avoidableCost"), auditMetrics.avoidableCostRunRate],
                [appT(locale, "report.metrics.workingCapital"), auditMetrics.workingCapitalExposure],
                [appT(locale, "report.metrics.controlRisk"), auditMetrics.controlRiskExposure],
              ].map(([label, amount]) => (
                <div
                  key={String(label)}
                  style={{
                    padding: "16px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="gray">{label}</div>
                  <div style={{ fontSize: "24px", fontWeight: 900, marginTop: "8px" }}>
                    €{displayNumber(amount).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {isUnlocked && isStructuredAudit && (
          <div className="audit-card" style={{ marginTop: "28px" }}>
            <div className="audit-section-kicker">{appT(locale, "report.evidenceKicker")}</div>
            <h2>{appT(locale, "report.verifiedFindings")}</h2>
            <p className="gray" style={{ marginTop: "10px", lineHeight: 1.7 }}>
              Each item below is linked to extracted source evidence. “Potential fraud indicator” describes a control signal, not a confirmed conclusion.
            </p>
            <div style={{ display: "grid", gap: "12px", marginTop: "18px" }}>
              {engineFindings.length === 0 && (
                <p className="gray">No deterministic findings were generated from the available data.</p>
              )}
              {engineFindingsView.map((finding: any, index: number) => {
                const findingId = String(finding.id || "");
                const severity = String(finding.severity || "MEDIUM").toUpperCase();
                const severityColor =
                  severity === "CRITICAL" ? "#dc2626" :
                    severity === "HIGH" ? "#ea580c" :
                      severity === "MEDIUM" ? "#ca8a04" : "#2563eb";
                const evidence = Array.isArray(finding.evidence) ? finding.evidence : [];
                const amount = finding.quantification?.amount;
                const currency = finding.quantification?.currency || "EUR";
                const linkedCompany = String(
                  finding.vendor ||
                  finding.supplier ||
                  finding.counterparty ||
                  evidence.find((item: any) =>
                    item && typeof item === "object" &&
                    (item.vendor || item.supplier || item.counterparty || item.merchant)
                  )?.vendor ||
                  evidence.find((item: any) =>
                    item && typeof item === "object" &&
                    (item.vendor || item.supplier || item.counterparty || item.merchant)
                  )?.supplier ||
                  evidence.find((item: any) =>
                    item && typeof item === "object" &&
                    (item.vendor || item.supplier || item.counterparty || item.merchant)
                  )?.counterparty ||
                  evidence.find((item: any) =>
                    item && typeof item === "object" &&
                    (item.vendor || item.supplier || item.counterparty || item.merchant)
                  )?.merchant ||
                  ""
                ).trim();

                return (
                  <details
                    key={finding.id || index}
                    style={{
                      border: "1px solid rgba(148,163,184,0.28)",
                      borderRadius: "14px",
                      padding: "14px 16px",
                      background: "rgba(255,255,255,0.035)",
                    }}
                  >
                    <summary style={{ cursor: "pointer", listStyle: "none", display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <span style={{ color: severityColor, fontWeight: 900 }}>
                        {severity}
                      </span>
                      <strong style={{ flex: "1 1 auto" }}>{finding.title || "Untitled finding"}</strong>
                      {finding._count > 1 && (
                        <span className="finding-count">{appT(locale, "report.instances", { count: String(finding._count) })}</span>
                      )}
                      {finding._totalAmount >= 100 && (
                        <span className="finding-amount">
                          {new Intl.NumberFormat("en-GB", { style: "currency", currency: String(finding.quantification?.currency || "EUR"), maximumFractionDigits: 0 }).format(finding._totalAmount)}
                        </span>
                      )}
                    </summary>
                    <div style={{ marginTop: "14px", lineHeight: 1.7 }}>
                      <p>{finding.description || "No description available."}</p>
                      <p className="gray" style={{ marginTop: "8px" }}>
                        Rule: {finding.ruleId || "n/a"} · Confidence: {Math.round(Number(finding.confidence || 0) * 100)}%
                        {amount !== null && amount !== undefined && " · " + currency + " " + displayNumber(amount).toLocaleString()}
                      </p>
                      <p style={{ marginTop: "10px" }}>
                        <strong>Action:</strong> {finding.recommendedAction || "Validate the underlying evidence."}
                      </p>
                      {Array.isArray(finding._instances) && finding._instances.length > 1 && (
                        <div style={{ marginTop: "12px" }}>
                          <div className="subsection-label">Instances</div>
                          <div className="finding-instance-list">
                            {finding._instances.map((instance: any, instanceIndex: number) => {
                              const firstEvidence = Array.isArray(instance.evidence) ? instance.evidence[0] : null;
                              const label =
                                firstEvidence?.vendor ||
                                firstEvidence?.invoice ||
                                instance.item ||
                                instance.ruleId ||
                                "Instance";
                              const instanceAmount = Number(instance.quantification?.amount) || 0;
                              return (
                                <div key={instanceIndex} className="finding-instance">
                                  <span>{label}</span>
                                  <span>
                                    {instanceAmount > 0
                                      ? new Intl.NumberFormat("en-GB", { style: "currency", currency: String(instance.quantification?.currency || "EUR"), maximumFractionDigits: 0 }).format(instanceAmount)
                                      : ""}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {evidence.length > 0 && (
                        <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
                          {evidence.map((item: any, evidenceIndex: number) => (
                            <li key={evidenceIndex}>
                              {item.detail || "Source evidence"}
                              {" — "}{item.source || "uploaded document"}
                              {item.page ? ", page " + item.page : ""}
                              {item.row ? ", row " + item.row : ""}
                            </li>
                          ))}
                        </ul>
                      )}
                      {findingId && (
                        <CompanyResearchButton
                          reportId={report.id}
                          findingId={findingId}
                          companyName={linkedCompany || null}
                        />
                      )}
                      {findingId && (
                        <FindingReview
                          reportId={report.id}
                          findingId={findingId}
                          initialValue={findingReviewsByFindingId[findingId]?.verdict}
                          initialNote={findingReviewsByFindingId[findingId]?.note}
                        />
                      )}
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        )}

        {workspace.hasBusinessAccess && previousClientAudit && (
          <div className="audit-card" style={{ marginTop: "28px" }}>
            <h2>Audit Comparison</h2>

            <p className="gray" style={{ marginTop: "12px", lineHeight: 1.7 }}>
              Compared with previous audit for this client:
              {" "}
              <strong>{previousClientAudit.fileUrl}</strong>
            </p>

            <div
              style={{
                marginTop: "18px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: "16px",
              }}
            >
              <div
                style={{
                  padding: "16px",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="gray">Previous Leakage</div>
                <div style={{ fontSize: "28px", fontWeight: 900, marginTop: "8px" }}>
                  {previousLeakage}/100
                </div>
              </div>

              <div
                style={{
                  padding: "16px",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="gray">Current Leakage</div>
                <div style={{ fontSize: "28px", fontWeight: 900, marginTop: "8px" }}>
                  {currentLeakage}/100
                </div>
              </div>

              <div
                style={{
                  padding: "16px",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="gray">Leakage Change</div>
                <div
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    marginTop: "8px",
                    color: leakageImprovement >= 0 ? "#4ade80" : "#f87171",
                  }}
                >
                  {leakageImprovement >= 0 ? "-" : "+"}
                  {Math.abs(leakagePointChange)} pts
                </div>
              </div>

              <div
                style={{
                  padding: "16px",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="gray">Savings Change</div>
                <div
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    marginTop: "8px",
                    color: savingsChange >= 0 ? "#4ade80" : "#f87171",
                  }}
                >
                  {savingsChange >= 0 ? "+" : "-"}€{Math.abs(savingsChange).toLocaleString()}
                </div>
              </div>
            </div>

            {findingTrend && (
              <div
                style={{
                  marginTop: "24px",
                  paddingTop: "22px",
                  borderTop: "1px solid rgba(148,163,184,0.18)",
                }}
              >
                <div className="audit-section-kicker">Recurring control trend</div>
                <h3 style={{ marginTop: "6px" }}>What changed in the evidence-backed rules</h3>
                <p className="gray" style={{ marginTop: "10px", lineHeight: 1.7 }}>
                  This compares rule families between the latest two audits for the same client. A rule that is no longer detected is not automatically confirmed as resolved; validate the underlying evidence and control outcome.
                </p>

                {!findingTrend.hasComparableHistory ? (
                  <p className="gray" style={{ marginTop: "16px" }}>
                    A full rule-family comparison becomes available after two structured audits for this client.
                  </p>
                ) : (
                  <>
                    <div
                      style={{
                        marginTop: "18px",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
                        gap: "12px",
                      }}
                    >
                      {[
                        ["Current findings", findingTrend.currentCount],
                        ["Previous findings", findingTrend.previousCount],
                        ["Recurring rule families", findingTrend.recurring.length],
                        ["New rule families", findingTrend.newRuleFamilies.length],
                        ["Not detected now", findingTrend.noLongerDetected.length],
                      ].map(([label, value]) => (
                        <div
                          key={String(label)}
                          style={{
                            padding: "14px",
                            borderRadius: "12px",
                            background: "rgba(255,255,255,0.035)",
                            border: "1px solid rgba(255,255,255,0.06)",
                          }}
                        >
                          <div className="gray">{label}</div>
                          <div style={{ fontSize: "24px", fontWeight: 900, marginTop: "7px" }}>
                            {value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div
                      style={{
                        marginTop: "18px",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
                        gap: "14px",
                      }}
                    >
                      <div
                        style={{
                          padding: "15px",
                          borderRadius: "12px",
                          background: "rgba(250,204,21,0.08)",
                          border: "1px solid rgba(250,204,21,0.18)",
                        }}
                      >
                        <strong>Recurring</strong>
                        {findingTrend.recurring.length === 0 ? (
                          <p className="gray" style={{ marginTop: "8px" }}>No recurring rule family detected.</p>
                        ) : (
                          <ul style={{ marginTop: "8px", paddingLeft: "18px" }}>
                            {findingTrend.recurring.slice(0, 6).map((family) => (
                              <li key={family.ruleId} style={{ marginTop: "5px" }}>
                                {formatRuleFamily(family.ruleId)} · {family.previousCount} → {family.currentCount}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div
                        style={{
                          padding: "15px",
                          borderRadius: "12px",
                          background: "rgba(239,68,68,0.08)",
                          border: "1px solid rgba(239,68,68,0.18)",
                        }}
                      >
                        <strong>New this period</strong>
                        {findingTrend.newRuleFamilies.length === 0 ? (
                          <p className="gray" style={{ marginTop: "8px" }}>No new rule family detected.</p>
                        ) : (
                          <ul style={{ marginTop: "8px", paddingLeft: "18px" }}>
                            {findingTrend.newRuleFamilies.slice(0, 6).map((family) => (
                              <li key={family.ruleId} style={{ marginTop: "5px" }}>
                                {formatRuleFamily(family.ruleId)} · {family.currentCount}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div
                        style={{
                          padding: "15px",
                          borderRadius: "12px",
                          background: "rgba(34,197,94,0.08)",
                          border: "1px solid rgba(34,197,94,0.18)",
                        }}
                      >
                        <strong>Not detected now</strong>
                        {findingTrend.noLongerDetected.length === 0 ? (
                          <p className="gray" style={{ marginTop: "8px" }}>No prior rule family disappeared from this period.</p>
                        ) : (
                          <ul style={{ marginTop: "8px", paddingLeft: "18px" }}>
                            {findingTrend.noLongerDetected.slice(0, 6).map((family) => (
                              <li key={family.ruleId} style={{ marginTop: "5px" }}>
                                {formatRuleFamily(family.ruleId)} · was {family.previousCount}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {isUnlocked ? (
          <>
            {isLimitedDataReport && (
              <div
                className="audit-card"
                style={{
                  marginTop: "28px",
                  border: "1px solid #facc15",
                  background: "#fefce8",
                }}
              >
                <h2>Limited-data report</h2>
                <p style={{ marginTop: "12px", color: "#713f12", lineHeight: 1.7 }}>
                  Effluxa generated a conservative fallback report because the uploaded document
                  or AI response could not support a complete structured audit.
                </p>
                {reportQualityReason && (
                  <p style={{ marginTop: "10px", color: "#713f12", lineHeight: 1.7 }}>
                    Reason: {reportQualityReason}
                  </p>
                )}
              </div>
            )}

            <div className="savings-card" style={{ marginTop: "28px" }}>
              <div className="audit-section-kicker">Commercial opportunity</div>
              <h2>{appT(locale, "report.savingsTitle")}</h2>
              <p className="savings-value">€{estimatedSavings.toLocaleString()}</p>
              <p style={{ marginTop: "12px", color: "#166534", lineHeight: 1.7 }}>
                Use this as a prioritisation signal, then validate the underlying transactions before taking action.
              </p>
            </div>

            <div className="audit-card" style={{ marginTop: "28px" }}>
              <h2>{appT(locale, "report.quickWins")}</h2>
              <ul style={{ marginTop: "16px", lineHeight: 1.8 }}>
                {quickWins.map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="audit-card" style={{ marginTop: "28px" }}>
              <h2>{appT(locale, "report.highCostCategories")}</h2>
              <ul style={{ marginTop: "16px", lineHeight: 1.8 }}>
                {highCostCategories.map((item: any, index: number) => (
                  <li key={index}>
                    {item.category} — €{item.amount || 0} — {item.reason}
                  </li>
                ))}
              </ul>
            </div>

            <div className="audit-card" style={{ marginTop: "28px" }}>
              <h2>Anomalies & Duplicate Payment Risks</h2>
              <ul style={{ marginTop: "16px", lineHeight: 1.8 }}>
                {anomalies.map((item, index) => (
                  <li key={`a-${index}`}>
                    <strong>{item.item}</strong>{item.reason ? ` — ${item.reason}` : ""}
                  </li>
                ))}
                {duplicatePaymentRisks.map((item, index) => (
                  <li key={`d-${index}`}>
                    <strong>{item.item}</strong>{item.reason ? ` — ${item.reason}` : ""}
                  </li>
                ))}
              </ul>
            </div>

            <div className="audit-card" style={{ marginTop: "28px" }}>
              <h2>{appT(locale, "report.cashFlow")}</h2>
              <ul style={{ marginTop: "16px", lineHeight: 1.8 }}>
                {cashflowObservations.map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="audit-card" style={{ marginTop: "28px" }}>
              <h2>{appT(locale, "report.cfoSummary")}</h2>
              <p style={{ marginTop: "16px", lineHeight: 1.8 }}>
                {cfoSummary}
              </p>
            </div>

            <div className="audit-card" style={{ marginTop: "28px" }}>
              <h2>{appT(locale, "report.keyFindings")}</h2>
              <ul style={{ marginTop: "16px", lineHeight: 1.8 }}>
                {keyFindings.map(
                  (item: string, index: number) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>

            <div className="audit-card" style={{ marginTop: "28px" }}>
              <h2>{appT(locale, "report.topVendors")}</h2>
              <ul style={{ marginTop: "16px", lineHeight: 1.8 }}>
                {topVendors.map((vendor: any, index: number) => (
                  <li key={index}>
                    {vendor.vendor} — €{vendor.amount}
                  </li>
                ))}
              </ul>
            </div>

            <div className="audit-card" style={{ marginTop: "28px" }}>
              <h2>{appT(locale, "report.recommendations")}</h2>
              <ul style={{ marginTop: "16px", lineHeight: 1.8 }}>
                {recommendations.map(
                  (item: string, index: number) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>

            <div style={{ marginTop: "28px" }}>
              <a href={`/api/reports/${report.id}/download`}>
                <button className="primary-button">
                  {appT(locale, "report.downloadPdf")}
                </button>
              </a>

              <ShareReportButton reportId={report.id} label={appT(locale, "report.share")} />
            </div>

            {nextAuditHref && (
              <div
                className="audit-card"
                style={{
                  marginTop: "28px",
                  border: "1px solid rgba(129,140,248,0.30)",
                  background: "rgba(99,102,241,0.08)",
                }}
              >
                <div className="audit-section-kicker">Continue the control loop</div>
                <h2 style={{ marginTop: "6px" }}>Run the next-period audit</h2>
                <p className="gray" style={{ marginTop: "10px", lineHeight: 1.7 }}>
                  Keep this client&apos;s evidence history together and compare the next reporting period against the current findings.
                </p>
                <Link href={nextAuditHref}>
                  <button className="primary-button" style={{ marginTop: "16px" }}>
                    Upload next period for {nextAuditClientName}
                  </button>
                </Link>
              </div>
            )}
          </>
        ) : (
          <div
            style={{
              marginTop: "40px",
              padding: "32px",
              borderRadius: "22px",
              background: "#fff3f3",
              border: "1px solid #ffd0d0",
              color: "#0f172a",
            }}
          >
            <h2>Unlock Full AI Audit</h2>

            <p style={{ marginTop: "12px", color: "#334155", lineHeight: 1.7 }}>
              Unlock estimated savings, vendor insights, leakage analysis, and full AI recommendations.
            </p>

            <div
              style={{
                marginTop: "24px",
                padding: "22px",
                borderRadius: "18px",
                background: "#ffffff",
                border: "1px solid #e2e8f0",
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "14px" }}>
                What You Unlock With Full Audit
              </h3>

              <div
                style={{
                  display: "grid",
                  gap: "10px",
                  color: "#334155",
                  lineHeight: 1.7,
                  fontSize: "15px",
                }}
              >
                <div>✓ Full AI financial leak audit</div>
                <div>✓ Estimated savings opportunity analysis</div>
                <div>✓ Vendor and spend breakdown</div>
                <div>✓ Executive summary</div>
                <div>✓ AI-generated recommendations</div>
                <div>✓ Downloadable PDF report</div>
              </div>

              <div
                style={{
                  marginTop: "18px",
                  paddingTop: "18px",
                  borderTop: "1px solid #e2e8f0",
                  color: "#64748b",
                  fontSize: "13px",
                  lineHeight: 1.7,
                }}
              >
                One-time payment or included with Effluxa Pro and Agency. Effluxa provides AI-generated informational analysis and not financial, tax, legal, or investment advice.
              </div>
            </div>

            <div style={{ marginTop: "24px" }}>
              <UpgradeButton reportId={report.id} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
