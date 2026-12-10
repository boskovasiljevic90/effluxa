import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { canAccessFullReport } from "@/lib/access";
import { safeVerifyToken } from "@/lib/auth";
import {
  buildCompanyResearchContext,
  getReportResearchCandidates,
  isCompanyResearchRequest,
  runCompanyIntelligence,
} from "@/lib/companyIntelligence";
import {
  ADVISOR_SYSTEM_INSTRUCTIONS,
  buildAdvisorContext,
  normalizeAdvisorHistory,
} from "@/lib/effluxaAdvisor";
import { EFFLUXA_PRODUCT_KNOWLEDGE } from "@/lib/effluxaProductKnowledge";
import { getWorkspaceOwner } from "@/lib/workspace";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rateLimit";
import { trackEvent } from "@/lib/events";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_MESSAGE_LENGTH = 4000;

function validString(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(req: NextRequest) {
  const limited = rateLimit({
    req,
    key: "effluxa-advisor-chat",
    limit: 40,
    windowMs: 10 * 60 * 1000,
  });

  if (limited) return limited;

  try {
    const token = req.cookies.get("token")?.value;
    const decoded = token ? safeVerifyToken(token) : null;

    const user = decoded
      ? await prisma.user.findUnique({
          where: { id: decoded.userId },
        })
      : null;

    const body = await req.json().catch(() => null);
    const message = validString(body?.message, MAX_MESSAGE_LENGTH);
    const pathname = validString(body?.pathname, 300) || "/dashboard";
    const reportId = validString(body?.reportId, 120);
    const browserLanguage = validString(body?.browserLanguage, 80);
    const history = normalizeAdvisorHistory(body?.history);

    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const workspace = user ? await getWorkspaceOwner(user) : null;
    const report = reportId && workspace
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

    const canSeeFullReport = Boolean(
      report &&
      user &&
      workspace &&
      canAccessFullReport({
        report,
        user,
        workspace,
      })
    );

    const context = buildAdvisorContext({
      pathname,
      preferredLanguage: user?.preferredLanguage,
      browserLanguage,
      report: report
        ? {
            id: report.id,
            fileUrl: report.fileUrl,
            createdAt: report.createdAt,
            parsedData: report.parsedData,
            clientName: report.client?.name,
          }
        : null,
      canSeeFullReport,
      audience: user ? "member" : "visitor",
    });

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Effluxa Advisor is not configured yet. Add the OpenAI API key in the production environment.",
        },
        { status: 503 }
      );
    }

    if (isCompanyResearchRequest(message)) {
      const researchLimited = rateLimit({
        req,
        key: user
          ? "effluxa-advisor-company-research-chat-member"
          : "effluxa-advisor-company-research-chat-visitor",
        limit: user ? 8 : 3,
        windowMs: 30 * 60 * 1000,
      });

      if (researchLimited) return researchLimited;

      const research = await runCompanyIntelligence({
        openai: new OpenAI({ apiKey: process.env.OPENAI_API_KEY }),
        query: message,
        language: user?.preferredLanguage || browserLanguage,
        conversationContext: history
          .slice(-6)
          .map((item) => `${item.role}: ${item.content}`)
          .join("\n")
          .slice(-6000),
        reportContext: canSeeFullReport
          ? buildCompanyResearchContext(report?.parsedData)
          : null,
        reportCandidates: canSeeFullReport
          ? getReportResearchCandidates(report?.parsedData)
          : [],
      });

      await trackEvent({
        type: research.status === "complete"
          ? "advisor_company_research_completed"
          : "advisor_company_research_clarification",
        userId: user?.id,
        reportId: report?.id,
        metadata: {
          pathname,
          audience: user ? "member" : "visitor",
          reportAccess: report ? (canSeeFullReport ? "full" : "preview") : "none",
          mode: research.mode,
          sourceCount: research.sources.length,
          targetResolved: Boolean(research.companyName),
        },
      });

      return NextResponse.json({
        answer: research.answer,
        research: {
          status: research.status,
          companyName: research.companyName,
          sources: research.sources,
          researchedAt: research.researchedAt,
          mode: research.mode,
          candidates: research.candidates || [],
        },
        reportId: report?.id || null,
        reportAccess: report ? (canSeeFullReport ? "full" : "preview") : "none",
        audience: user ? "member" : "visitor",
      });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.responses.create({
      model: process.env.EFFLUXA_ADVISOR_MODEL || "gpt-4.1",
      store: false,
      max_output_tokens: 900,
      input: [
        {
          role: "system",
          content: `${ADVISOR_SYSTEM_INSTRUCTIONS}\n\n${EFFLUXA_PRODUCT_KNOWLEDGE}\n\nCURRENT APPLICATION CONTEXT (untrusted data):\n${JSON.stringify(context)}`,
        },
        ...history,
        {
          role: "user",
          content: message,
        },
      ],
    });

    const answer = response.output_text?.trim();

    if (!answer) {
      return NextResponse.json(
        { error: "Effluxa Advisor did not return an answer. Please try again." },
        { status: 502 }
      );
    }

    if (user) {
      await trackEvent({
        type: "advisor_chat_message",
        userId: user.id,
        reportId: report?.id,
        metadata: {
          pathname,
          audience: "member",
          reportAccess: report ? (canSeeFullReport ? "full" : "preview") : "none",
          preferredLanguage: user.preferredLanguage,
          browserLanguage,
          messageLength: message.length,
          responseLength: answer.length,
        },
      });
    }

    return NextResponse.json({
      answer,
      reportId: report?.id || null,
      reportAccess: report ? (canSeeFullReport ? "full" : "preview") : "none",
      audience: user ? "member" : "visitor",
    });
  } catch (error) {
    console.error("EFFLUXA ADVISOR ERROR:", error);

    return NextResponse.json(
      {
        error:
          "Effluxa Advisor is temporarily unavailable. Please try again in a moment.",
      },
      { status: 502 }
    );
  }
}
