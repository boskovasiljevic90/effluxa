import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { canAccessFullReport } from "@/lib/access";
import { safeVerifyToken } from "@/lib/auth";
import {
  buildCompanyResearchContext,
  getReportResearchCandidates,
  runCompanyIntelligence,
  type CompanyResearchMode,
} from "@/lib/companyIntelligence";
import { getWorkspaceOwner } from "@/lib/workspace";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rateLimit";
import { trackEvent } from "@/lib/events";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function validString(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function researchMode(value: unknown): CompanyResearchMode {
  return value === "deep" ? "deep" : "fast";
}

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    const decoded = token ? safeVerifyToken(token) : null;
    const limited = rateLimit({
      req,
      key: decoded
        ? "effluxa-advisor-company-research-member"
        : "effluxa-advisor-company-research-visitor",
      limit: decoded ? 12 : 3,
      windowMs: 30 * 60 * 1000,
    });

    if (limited) return limited;

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "Effluxa Advisor company research is not configured yet." },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => null);
    const query = validString(body?.query, 1800);
    const companyName = validString(body?.companyName, 180);
    const country = validString(body?.country, 100);
    const domain = validString(body?.domain, 180);
    const findingId = validString(body?.findingId, 120);
    const reportId = validString(body?.reportId, 120);
    const pathname = validString(body?.pathname, 300) || "/dashboard";
    const browserLanguage = validString(body?.browserLanguage, 80);
    const preferredLanguage = validString(body?.preferredLanguage, 80);
    const mode = researchMode(body?.mode);

    if (!query && !companyName) {
      return NextResponse.json(
        { error: "Tell Effluxa Advisor which company to research." },
        { status: 400 }
      );
    }

    const user = decoded
      ? await prisma.user.findUnique({ where: { id: decoded.userId } })
      : null;
    const workspace = user ? await getWorkspaceOwner(user) : null;

    const report = reportId && user && workspace
      ? await prisma.upload.findFirst({
          where: {
            id: reportId,
            userId: workspace.owner.id,
          },
          include: {
            client: {
              select: { name: true },
            },
          },
        })
      : null;

    if (reportId && user && !report) {
      return NextResponse.json({ error: "Report not found." }, { status: 404 });
    }

    const canSeeFullReport = Boolean(
      report &&
      user &&
      workspace &&
      canAccessFullReport({ report, user, workspace })
    );

    const reportCandidates = canSeeFullReport
      ? getReportResearchCandidates(report?.parsedData)
      : [];
    const reportContext = canSeeFullReport
      ? buildCompanyResearchContext(report?.parsedData, findingId || null)
      : null;

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await runCompanyIntelligence({
      openai,
      query: query || `Research this company: ${companyName}`,
      companyName: companyName || null,
      country,
      domain,
      language: preferredLanguage || browserLanguage,
      mode,
      reportContext,
      reportCandidates,
    });

    await trackEvent({
      type: result.status === "complete"
        ? "advisor_company_research_completed"
        : "advisor_company_research_clarification",
      userId: user?.id,
      reportId: report?.id,
      metadata: {
        pathname,
        audience: user ? "member" : "visitor",
        reportAccess: report ? (canSeeFullReport ? "full" : "preview") : "none",
        mode,
        sourceCount: result.sources.length,
        targetResolved: Boolean(result.companyName),
      },
    });

    return NextResponse.json({
      ...result,
      audience: user ? "member" : "visitor",
      reportId: report?.id || null,
      reportAccess: report ? (canSeeFullReport ? "full" : "preview") : "none",
    });
  } catch (error) {
    console.error("EFFLUXA ADVISOR COMPANY RESEARCH ERROR:", error);

    return NextResponse.json(
      {
        error:
          "Effluxa Advisor could not complete the public company research. Please try again.",
      },
      { status: 502 }
    );
  }
}

