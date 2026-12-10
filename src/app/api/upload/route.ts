export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeAppLocale, reportLanguageName } from "@/lib/i18n";
import { safeVerifyToken } from "@/lib/auth";
import OpenAI from "openai";
import * as XLSX from "xlsx";
import { trackEvent } from "@/lib/events";
import { trackError } from "@/lib/errorTracking";
import { getWorkspaceOwner } from "@/lib/workspace";
import { sendAdminNotificationEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";
import { canUseUnlimitedUploads } from "@/lib/access";
import { deductPartnerCredit } from "@/lib/partner";
import { buildFallbackAuditReport, normalizeAuditReport, shouldUseFallbackReport } from "@/lib/reportQuality";
import { validateUploadFile } from "@/lib/uploadValidation";
import { extractText } from "@/lib/fileParser";
import { analyzeAuditV2 } from "@/lib/audit-v2";
import { analyzeAuditV3 } from "@/lib/audit-v3";
import { createHash, randomUUID } from "crypto";
import { Prisma } from "@prisma/client";

export const runtime = "nodejs";
export const maxDuration = 300;

function extractJSON(text: string) {
  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  const match = cleaned.match(/\{[\s\S]*\}/);
  if (!match) return null;

  return match[0]
    .replace(/,\s*}/g, "}")
    .replace(/,\s*]/g, "]");
}

function safeParseAIJson(raw: string) {
  const jsonString = extractJSON(raw);

  if (!jsonString) {
    throw new Error("AI did not return JSON.");
  }

  try {
    return JSON.parse(jsonString);
  } catch {
    throw new Error("AI returned invalid JSON. Please try again.");
  }
}

type PublicAuditJob = {
  id: string;
  fileName: string;
  fileSize: number;
  status: string;
  attemptCount: number;
  maxAttempts: number;
  reportId: string | null;
  lastError: string | null;
  nextAttemptAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

function serializeAuditJob(job: PublicAuditJob) {
  return {
    id: job.id,
    fileName: job.fileName,
    fileSize: job.fileSize,
    status: job.status,
    attemptCount: job.attemptCount,
    maxAttempts: job.maxAttempts,
    reportId: job.reportId,
    lastError: job.lastError,
    nextAttemptAt: job.nextAttemptAt?.toISOString() || null,
    createdAt: job.createdAt.toISOString(),
    updatedAt: job.updatedAt.toISOString(),
  };
}

export async function POST(req: NextRequest) {
  try {
    const limited = rateLimit({
      req,
      key: "upload",
      limit: 6,
      windowMs: 60000,
    });

    if (limited) return limited;

    const token = req.cookies.get("token")?.value;
    const decoded = token ? safeVerifyToken(token) : null;

    if (!decoded) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const userLimited = rateLimit({
      req,
      key: "upload_user:" + user.id,
      limit: 3,
      windowMs: 60000,
    });

    if (userLimited) return userLimited;

    const now = new Date();
    const weeklyWindowMs = 7 * 24 * 60 * 60 * 1000;
    const resetAt = user.weeklyResetDate?.getTime() || 0;
    const weeklyWindowExpired = now.getTime() - resetAt >= weeklyWindowMs;

    if (weeklyWindowExpired) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          weeklyUploadCount: 0,
          weeklyResetDate: now,
        },
      });

      user.weeklyUploadCount = 0;
      user.weeklyResetDate = now;
    }

    const workspace = await getWorkspaceOwner(user);
    const hasUnlimitedUploads = canUseUnlimitedUploads({ user, workspace });

    if (!hasUnlimitedUploads && user.weeklyUploadCount >= 3) {
      return NextResponse.json(
        {
          error: "You have reached your free audit limit. Upgrade to Effluxa Pro or Agency for unlimited audits.",
        },
        { status: 403 }
      );
    }

    // Partner white-label: each client review consumes one prepaid credit.
    const partnerState = await prisma.user.findUnique({
      where: { id: workspace.owner.id },
      select: { role: true, partnerActive: true, partnerCredits: true },
    });

    if (partnerState?.role === "PARTNER" && partnerState.partnerActive && partnerState.partnerCredits <= 0) {
      return NextResponse.json(
        {
          error: "No review credits left. Top up your partner credits to run another client review.",
          code: "partner_credits_exhausted",
        },
        { status: 402 }
      );
    }

    // Agency plan includes 10 white-label client reviews per calendar month.
    if (partnerState?.role !== "PARTNER") {
      const ownerAccount = await prisma.user.findUnique({
        where: { id: workspace.owner.id },
        select: {
          email: true,
          paddleSubscriptionId: true,
          subscriptionStatus: true,
          subscriptionEndDate: true,
          complimentaryAgencyAccessUntil: true,
          complimentaryAgencyAccessRevokedAt: true,
        },
      });
      const { hasActiveAgencyAccess } = await import("@/lib/complimentaryAccess");
      if (ownerAccount && hasActiveAgencyAccess(ownerAccount)) {
        const monthStart = new Date();
        monthStart.setDate(1);
        monthStart.setHours(0, 0, 0, 0);
        const monthlyReviews = await prisma.upload.count({
          where: { userId: workspace.owner.id, createdAt: { gte: monthStart } },
        });
        if (monthlyReviews >= 10) {
          return NextResponse.json(
            {
              error: "You have used the 10 white-label reviews included in the Agency plan this month. Buy a partner credit pack or contact support to add more.",
              code: "agency_quota_exhausted",
            },
            { status: 402 }
          );
        }
      }
    }

    const formData = await req.formData();
    const uploadedValue = formData.get("file");
    const file =
      uploadedValue &&
      typeof uploadedValue !== "string" &&
      typeof uploadedValue.arrayBuffer === "function"
        ? uploadedValue as File
        : null;
    const rawClientId = formData.get("clientId") as string | null;
    const clientId = rawClientId?.trim() || null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const client = clientId
      ? await prisma.client.findFirst({
          where: {
            id: clientId,
            ownerId: workspace.owner.id,
          },
        })
      : null;

    if (clientId && !client) {
      return NextResponse.json(
        { error: "Selected client was not found in this workspace." },
        { status: 400 }
      );
    }

    const fileValidation = await validateUploadFile(file);

    if (!fileValidation.valid) {
      return NextResponse.json(
        { error: fileValidation.error },
        { status: 400 }
      );
    }

    const sourceBytes = Buffer.from(await file.arrayBuffer());
    const fileHash = createHash("sha256").update(sourceBytes).digest("hex");
    const requestedIdempotencyKey =
      req.headers.get("idempotency-key") ||
      (formData.get("idempotencyKey") as string | null);
    const rawIdempotencyKey = (requestedIdempotencyKey || randomUUID()).trim();

    if (!rawIdempotencyKey || rawIdempotencyKey.length > 128) {
      return NextResponse.json(
        { error: "Idempotency key must be between 1 and 128 characters." },
        { status: 400 }
      );
    }
    const idempotencyKey = rawIdempotencyKey;

    const uniqueJobWhere = {
      workspaceOwnerId_idempotencyKey: {
        workspaceOwnerId: workspace.owner.id,
        idempotencyKey,
      },
    } as const;
    const existingJob = await prisma.auditJob.findUnique({
      where: uniqueJobWhere,
    });

    if (existingJob) {
      if (existingJob.fileHash !== fileHash) {
        return NextResponse.json(
          { error: "This idempotency key was already used for a different file." },
          { status: 409 }
        );
      }

      return NextResponse.json({
        success: true,
        job: serializeAuditJob(existingJob),
      });
    }

    let job;

    try {
      job = await prisma.$transaction(async (tx) => {
        const createdJob = await tx.auditJob.create({
          data: {
            workspaceOwnerId: workspace.owner.id,
            createdByUserId: user.id,
            clientId: client?.id || null,
            fileName: file.name.slice(0, 500),
            fileType: file.type || null,
            fileSize: file.size,
            fileHash,
            idempotencyKey,
            language: user.preferredLanguage === "sr" ? "Serbian" : reportLanguageName(normalizeAppLocale(user.preferredLanguage)),
            status: "QUEUED",
            sourceBytes,
          },
        });

        await tx.user.update({
          where: { id: user.id },
          data: {
            weeklyUploadCount: { increment: 1 },
          },
        });

        return createdJob;
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        const racedJob = await prisma.auditJob.findUnique({
          where: uniqueJobWhere,
        });

        if (racedJob && racedJob.fileHash === fileHash) {
          return NextResponse.json({
            success: true,
            job: serializeAuditJob(racedJob),
          });
        }
      }

      throw error;
    }

    await trackEvent({
      type: "audit_job_created",
      userId: user.id,
      metadata: {
        auditJobId: job.id,
        fileName: job.fileName,
        fileSize: job.fileSize,
        workspaceOwnerId: workspace.owner.id,
        clientId: client?.id || null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        job: serializeAuditJob(job),
      },
      { status: 202 }
    );
  } catch (error) {
    console.error("AUDIT JOB CREATE ERROR:", error);
    await trackError({
      type: "audit_job_create_error",
      error,
    });

    return NextResponse.json(
      { error: "We couldn't queue this audit right now. Please try again." },
      { status: 500 }
    );
  }
}

type LegacyContentPart =
  | { type: "input_file"; file_data?: string; file_id?: string; filename?: string }
  | { type: "input_text"; text: string };

async function analyzeWithAI(file: File, financialText?: string) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
  });

  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

  const content: LegacyContentPart[] = [];

  if (isPdf) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const base64File = `data:application/pdf;base64,${buffer.toString("base64")}`;

    content.push({
      type: "input_file",
      file_data: base64File,
      filename: file.name,
    });
  }

  content.push({
    type: "input_text",
    text: `
You are Effluxa, a senior AI financial leakage auditor for small and mid-sized businesses.

Your job is to analyze uploaded financial documents and identify:
- unnecessary cost leakage
- overspending patterns
- vendor concentration risks
- duplicate or suspicious payments
- cash flow pressure
- operational inefficiencies
- practical savings opportunities

Return ONLY valid JSON.
Do not use markdown.
Do not add comments.
Do not add trailing commas.
If the document does not contain enough information for a field, use an empty array or "Insufficient data".

Return exactly this JSON structure:

{
  "executive_summary": "clear executive summary in 3-5 sentences",
  "leakage_score": 0,
  "risk_level": "Low | Medium | High | Critical",
  "estimated_savings": 0,
  "confidence_level": "Low | Medium | High",
  "key_findings": ["finding 1", "finding 2", "finding 3"],
  "top_vendors": [
    { "vendor": "Vendor name", "amount": 0, "reason": "why this vendor matters" }
  ],
  "high_cost_categories": [
    { "category": "Category name", "amount": 0, "observation": "cost observation" }
  ],
  "anomalies": [
    { "item": "Anomaly", "reason": "why it may require review" }
  ],
  "duplicate_payment_risks": [
    { "item": "Possible duplicate", "reason": "why it may be duplicate" }
  ],
  "cashflow_observations": ["observation 1", "observation 2"],
  "quick_wins": ["quick win 1", "quick win 2", "quick win 3"],
  "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"],
  "cfo_summary": "short CFO-style conclusion"
}

Rules:
- leakage_score must be 0-100.
- estimated_savings must be numeric EUR estimate.
- Do not invent vendor names if not visible.
- If amounts are unclear, be conservative.
- Focus on practical business action, not generic advice.
- For weak or incomplete documents, explicitly say data is limited.

Financial data:
${financialText ? financialText.slice(0, 30000) : ""}
`
  });

  const response = await openai.responses.create({
    model: "gpt-4.1",
    input: [
      {
        role: "user",
        content,
      },
    ],
  } as unknown as Parameters<typeof openai.responses.create>[0]) as unknown as { output_text?: string };

  return safeParseAIJson(response.output_text || "");
}

async function legacySynchronousUpload(req: NextRequest) {
  try {
    const limited = rateLimit({
      req,
      key: "upload",
      limit: 6,
      windowMs: 60000,
    });

    if (limited) return limited;

    const token = req.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = safeVerifyToken(token);

    if (!decoded) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: {
        id: decoded.userId,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const userLimited = rateLimit({
      req,
      key: `upload_user:${user.id}`,
      limit: 3,
      windowMs: 60000,
    });

    if (userLimited) return userLimited;

    const now = new Date();
    const weeklyWindowMs = 7 * 24 * 60 * 60 * 1000;
    const resetAt = user.weeklyResetDate?.getTime() || 0;
    const weeklyWindowExpired = now.getTime() - resetAt >= weeklyWindowMs;

    if (weeklyWindowExpired) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          weeklyUploadCount: 0,
          weeklyResetDate: now,
        },
      });

      user.weeklyUploadCount = 0;
      user.weeklyResetDate = now;
    }

    const workspace = await getWorkspaceOwner(user);
    const hasUnlimitedUploads = canUseUnlimitedUploads({ user, workspace });

    if (!hasUnlimitedUploads && user.weeklyUploadCount >= 3) {
      return NextResponse.json(
        {
          error: "You have reached your free audit limit. Upgrade to Effluxa Pro or Agency for unlimited audits.",
        },
        { status: 403 }
      );
    }

    const formData = await req.formData();
    const uploadedValue = formData.get("file");
    const file =
      uploadedValue &&
      typeof uploadedValue !== "string" &&
      typeof uploadedValue.arrayBuffer === "function"
        ? (uploadedValue as File)
        : null;
    const rawClientId = formData.get("clientId") as string | null;
    const clientId = rawClientId?.trim() || null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const client = clientId
      ? await prisma.client.findFirst({
          where: {
            id: clientId,
            ownerId: workspace.owner.id,
          },
        })
      : null;

    if (clientId && !client) {
      return NextResponse.json(
        { error: "Selected client was not found in this workspace." },
        { status: 400 }
      );
    }

    const fileValidation = await validateUploadFile(file);

    if (!fileValidation.valid) {
      return NextResponse.json(
        { error: fileValidation.error },
        { status: 400 }
      );
    }

    const lowerName = file.name.toLowerCase();

    let financialText = "";

    if (lowerName.endsWith(".csv")) {
      financialText = await file.text();
    }

    if (lowerName.endsWith(".xlsx") || lowerName.endsWith(".xls")) {
      const buffer = Buffer.from(await file.arrayBuffer());

      const workbook = XLSX.read(buffer, {
        type: "buffer",
      });

      financialText = workbook.SheetNames.map((sheetName) => {
        const sheet = workbook.Sheets[sheetName];
        return `Sheet: ${sheetName}\n${XLSX.utils.sheet_to_csv(sheet)}`;
      }).join("\n\n");
    }

    if (lowerName.endsWith(".pdf")) {
      financialText = await extractText(Buffer.from(await file.arrayBuffer()), "application/pdf");
    }

    const analysisStartedAt = Date.now();
    let parsedData;
    let fallbackUsed = false;
    // Production is permanently on the validated V3 pipeline. This avoids a
    // build-time .env value silently routing live uploads through legacy V1.
    const auditEngine = process.env.NODE_ENV === "production"
      ? "v3"
      : process.env.EFFLUXA_AUDIT_V3_ENABLED === "true"
        ? "v3"
        : process.env.EFFLUXA_AUDIT_V2_ENABLED === "true"
          ? "v2"
          : "v1";

    try {
      if (auditEngine === "v3") {
        parsedData = await analyzeAuditV3({
          file,
          fileName: file.name,
          financialText,
          language: user.preferredLanguage === "sr" ? "Serbian" : reportLanguageName(normalizeAppLocale(user.preferredLanguage)),
        });
      } else if (auditEngine === "v2") {
        parsedData = await analyzeAuditV2({
          file,
          fileName: file.name,
          financialText,
          language: user.preferredLanguage === "sr" ? "Serbian" : reportLanguageName(normalizeAppLocale(user.preferredLanguage)),
        });
      } else {
        parsedData = normalizeAuditReport(
          await analyzeWithAI(file, financialText),
          {
            fileName: file.name,
            financialText,
          }
        );
      }
    } catch (analysisError) {
      if (!shouldUseFallbackReport(analysisError)) {
        throw analysisError;
      }

      console.warn("UPLOAD FALLBACK REPORT USED:", analysisError);
      fallbackUsed = true;

      parsedData = buildFallbackAuditReport({
        fileName: file.name,
        financialText,
        reason:
          analysisError instanceof Error
            ? analysisError.message
            : "AI output could not be converted into the required audit schema.",
      });
    }

    if (parsedData && typeof parsedData === "object" && !Array.isArray(parsedData)) {
      const reportData = parsedData as Record<string, any>;
      const existingQuality =
        reportData.report_quality &&
        typeof reportData.report_quality === "object" &&
        !Array.isArray(reportData.report_quality)
          ? reportData.report_quality
          : {};

      parsedData = {
        ...reportData,
        report_quality: {
          ...existingQuality,
          audit_engine: auditEngine,
          analysis_duration_ms: Date.now() - analysisStartedAt,
          fallback_used: fallbackUsed || existingQuality.fallback_used === true,
        },
      };
    }

    const storedReportData =
      parsedData && typeof parsedData === "object" && !Array.isArray(parsedData)
        ? (parsedData as Record<string, any>)
        : null;
    const storedReportQuality =
      storedReportData?.report_quality &&
      typeof storedReportData.report_quality === "object" &&
      !Array.isArray(storedReportData.report_quality)
        ? storedReportData.report_quality
        : null;

    const upload = await prisma.upload.create({
      data: {
        userId: workspace.owner.id,
        fileUrl: file.name,
        parsedData,
        summary: "AI financial leak audit generated",
        clientId: client?.id || null,
      },
    });

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        weeklyUploadCount: {
          increment: 1,
        },
      },
    });

    const partnerForDeduction = await prisma.user.findUnique({
      where: { id: workspace.owner.id },
      select: { role: true, partnerActive: true },
    });

    if (partnerForDeduction?.role === "PARTNER" && partnerForDeduction.partnerActive) {
      await deductPartnerCredit(workspace.owner.id);
    }

    await trackEvent({
      type: "upload_created",
      userId: user.id,
      reportId: upload.id,
      metadata: {
        fileName: file.name,
        fileSize: file.size,
        analysisVersion:
          parsedData && typeof parsedData === "object" && "analysisVersion" in parsedData && typeof parsedData.analysisVersion === "string"
            ? parsedData.analysisVersion
            : "1.0",
        auditEngine,
        analysisPath:
          storedReportQuality?.analysis_path || null,
        analysisDurationMs:
          storedReportQuality?.analysis_duration_ms || null,
        fallbackUsed,
        findingCount:
          Array.isArray(storedReportData?.findings)
            ? storedReportData.findings.length
            : null,
        extractedRecordCount:
          storedReportQuality?.extracted_record_count || null,
        workspaceOwnerId: workspace.owner.id,
        uploadedBy: user.email,
        clientId: client?.id || null,
        clientName: client?.name || null,
      },
    });

    return NextResponse.json({
      success: true,
      upload,
    });
  } catch (error: unknown) {
    console.error("UPLOAD ERROR:", error);

    await trackError({
      type: "ai_service_unavailable",
      error,
    });

    const message = error instanceof Error ? error.message : String(error || "");

    const isQuotaError =
      message.includes("429") ||
      message.toLowerCase().includes("quota") ||
      message.toLowerCase().includes("billing") ||
      message.toLowerCase().includes("insufficient_quota") ||
      message.toLowerCase().includes("rate_limit");

    if (isQuotaError) {
      await trackEvent({
        type: "ai_quota_exceeded",
        userId: undefined,
        metadata: {
          provider: "OpenAI",
          message,
          time: new Date().toISOString(),
        },
      });

      try {
        await sendAdminNotificationEmail({
          subject: "🚨 Effluxa AI processing unavailable",
          body: `AI processing is currently unavailable.

Reason:
${message}

Recommended action:
Check AI provider billing/quota and recharge credits if needed.

Time:
${new Date().toISOString()}`,
        });
      } catch (emailError) {
        console.error("ADMIN AI ALERT EMAIL ERROR:", emailError);
      }

      return NextResponse.json(
        {
          error:
            "AI analysis is temporarily unavailable. Our team has already been notified. Please try again in a few minutes.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error:
          "We couldn't complete your audit right now. Please try again in a few minutes.",
      },
      { status: 500 }
    );
  }
}
