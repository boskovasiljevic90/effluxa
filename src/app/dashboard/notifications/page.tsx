export const dynamic = "force-dynamic";

import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getUiLocale } from "@/lib/locale.server";
import { t as appT } from "@/lib/i18n";
import { getWorkspaceOwner } from "@/lib/workspace";
import MarkNotificationsReadButton from "./MarkNotificationsReadButton";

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

function notificationLabel(type: string, metadata: any, t: (key: string) => string) {
  if (type === "upload_created") return `${metadata?.uploadedBy || t("notif.uploadedBy")} ${metadata?.fileName || t("notif.financialDoc")}`;
  if (type === "report_unlocked") return t("notif.reportUnlocked");
  if (type === "checkout_created") return t("notif.checkout");
  if (type === "business_subscription_activated") return t("notif.businessActive");
  if (type === "business_subscription_cancelled") return t("notif.businessCancelled");
  if (type === "business_subscription_payment_failed") return t("notif.paymentFailed");
  if (type === "monthly_executive_summary_sent") return t("notif.monthlySent");
  if (type === "first_audit_reminder_sent") return t("notif.firstReminder");
  if (type === "team_invite_sent") return t("notif.teamInvite");
  if (type === "audit_job_created") return t("notif.jobCreated");
  if (type === "audit_job_started") return t("notif.jobStarted");
  if (type === "audit_job_completed") return t("notif.jobCompleted");
  if (type === "audit_job_failed") return t("notif.jobFailed");
  return type.replaceAll("_", " ");
}

export default async function NotificationsPage() {
  const user = await getUser();
  const locale = getUiLocale(user?.preferredLanguage);
  if (!user) redirect("/login");

  const workspace = await getWorkspaceOwner(user);

  const rawEvents = await prisma.event.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const events = rawEvents.filter((event) => {
    const metadata = event.metadata as any;

    return (
      event.userId === user.id ||
      event.userId === workspace.owner.id ||
      metadata?.workspaceOwnerId === workspace.owner.id
    );
  });

  const lastSeen = user.notificationLastSeenAt;

  return (
    <>
      <div className="topbar">
        <div>
          <div className="page-title">{appT(locale, "notif.title")}</div>
          <p className="gray" style={{ marginTop: "10px" }}>
            {appT(locale, "notif.subtitle")}
          </p>
        </div>

        <MarkNotificationsReadButton label={appT(locale, "notif.markAll")} />
      </div>

      <div className="card">
        {events.length === 0 ? (
          <p className="gray">{appT(locale, "notif.empty")}</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {events.map((event) => {
              const metadata = event.metadata as any;
              const unread = !lastSeen || event.createdAt > lastSeen;

              return (
                <div
                  key={event.id}
                  style={{
                    padding: "18px",
                    borderRadius: "16px",
                    background: unread ? "rgba(96,165,250,0.10)" : "rgba(255,255,255,0.04)",
                    border: unread ? "1px solid rgba(96,165,250,0.25)" : "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "14px", flexWrap: "wrap" }}>
                    <strong>{notificationLabel(event.type, metadata, (key) => appT(locale, key))}</strong>
                    {unread && <span style={{ color: "#60a5fa", fontWeight: 900 }}>{appT(locale, "notif.newBadge")}</span>}
                  </div>

                  <div className="gray" style={{ marginTop: "8px", fontSize: "13px" }}>
                    {new Date(event.createdAt).toLocaleString()}
                  </div>

                  {event.reportId && (
                    <div style={{ marginTop: "10px" }}>
                      <Link href={`/dashboard/reports/${event.reportId}`} style={{ color: "#60a5fa" }}>
                        {appT(locale, "notif.openReport")}
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
