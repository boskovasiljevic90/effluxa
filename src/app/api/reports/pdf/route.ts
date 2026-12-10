export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { prisma } from "@/lib/prisma";
import { getWorkspaceOwner } from "@/lib/workspace";
import { pdfLabels, pdfLocale } from "@/lib/pdfI18n";
import { trackEvent } from "@/lib/events";

function wrapText(text: string, maxLength = 88) {
  const words = String(text || "").split(" ");
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    if ((line + " " + word).trim().length > maxLength) {
      lines.push(line.trim());
      line = word;
    } else {
      line += " " + word;
    }
  }

  if (line.trim()) lines.push(line.trim());
  return lines;
}

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });

    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const workspace = await getWorkspaceOwner(user);
  const L = pdfLabels(pdfLocale(user?.preferredLanguage));
  const fillPdf = (template: string, values: Record<string, string>) =>
    Object.entries(values).reduce((acc, [key, value]) => acc.replaceAll(`{${key}}`, value), template);

    if (!workspace.hasBusinessAccess) {
      return NextResponse.json({ error: "Agency access required." }, { status: 403 });
    }

    const reports = await prisma.upload.findMany({
      where: { userId: workspace.owner.id },
      include: { client: true },
      orderBy: { createdAt: "desc" },
    });

    const totalAudits = reports.length;
    const structuredReports = reports.filter((report) => ["2.0", "3.0"].includes((report.parsedData as any)?.analysisVersion));
    const structuredMetrics = structuredReports.reduce(
      (totals, report) => {
        const metrics = (report.parsedData as any)?.metrics || {};
        return {
          duplicate: totals.duplicate + Number(metrics.potentialDuplicateExposure || 0),
          avoidable: totals.avoidable + Number(metrics.avoidableCostRunRate || 0),
          workingCapital: totals.workingCapital + Number(metrics.workingCapitalExposure || 0),
          controlRisk: totals.controlRisk + Number(metrics.controlRiskExposure || 0),
          findings: totals.findings + Number(metrics.findingCount || 0),
        };
      },
      { duplicate: 0, avoidable: 0, workingCapital: 0, controlRisk: 0, findings: 0 }
    );

    const totalSavings = reports.reduce((sum, report) => {
      const data = report.parsedData as any;
      return sum + (Number(data?.estimated_savings) || 0);
    }, 0);

    const leakageScores = reports
      .map((report) => Number((report.parsedData as any)?.leakage_score))
      .filter((score) => !Number.isNaN(score));

    const averageLeakage =
      leakageScores.length > 0
        ? Math.round(leakageScores.reduce((sum, score) => sum + score, 0) / leakageScores.length)
        : 0;

    const highestRisk = leakageScores.length > 0 ? Math.max(...leakageScores) : 0;

    await trackEvent({
      type: "workspace_pdf_exported",
      userId: user.id,
      metadata: {
        workspaceOwnerId: workspace.owner.id,
        reportCount: reports.length,
      },
    });

    const pdfDoc = await PDFDocument.create();
    let page = pdfDoc.addPage([595, 842]);

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    let y = 790;

    function ensureSpace(required = 70) {
      if (y < required) {
        page = pdfDoc.addPage([595, 842]);
        y = 790;
      }
    }

    function text(value: string, size = 11, isBold = false, color = rgb(0.1, 0.1, 0.1)) {
      ensureSpace(size + 35);
      page.drawText(String(value || ""), {
        x: 50,
        y,
        size,
        font: isBold ? bold : font,
        color,
      });
      y -= size + 8;
    }

    function paragraph(value: string, size = 11) {
      for (const line of wrapText(value)) text(line, size);
    }

    function section(title: string) {
      y -= 10;
      text(title, 16, true, rgb(0.05, 0.1, 0.2));
      y -= 4;
    }

    const workspaceOwner = workspace.owner as any;
    const companyName = workspaceOwner.companyName || "Effluxa";

    text(`${companyName} ${L.workspaceReport}`, 22, true, rgb(0.05, 0.1, 0.2));
    text(L.generatedBy, 10, false, rgb(0.35, 0.35, 0.35));
    text(`${L.date}: ${new Date().toLocaleString()}`, 10, false, rgb(0.35, 0.35, 0.35));

    section(L.executiveSummary);
    paragraph(
      fillPdf(L.workspaceSummary, {
        audits: String(totalAudits),
        savings: totalSavings.toLocaleString(),
        average: String(averageLeakage),
        highest: String(highestRisk),
      })
    );

    section(L.workspaceMetrics);
    text(`${L.totalAudits}: ${totalAudits}`, 12, true);
    text(`${L.potentialSavings}: EUR ${totalSavings.toLocaleString()}`, 12, true, rgb(0, 0.45, 0.15));
    text(`${L.averageScore}: ${averageLeakage}/100`, 12, true);
    text(`${L.highestRisk}: ${highestRisk}/100`, 12, true);

    if (structuredReports.length > 0) {
      section(L.engineMetrics);
      text(`${L.structuredReports}: ` + structuredReports.length, 12, true);
      text(`${L.verifiedFindings}: ` + structuredMetrics.findings, 12, true);
      text(`${L.duplicateExposure}: EUR ` + structuredMetrics.duplicate.toLocaleString(), 12, true);
      text(`${L.avoidableCost}: EUR ` + structuredMetrics.avoidable.toLocaleString(), 12, true, rgb(0, 0.45, 0.15));
      text(`${L.workingCapital}: EUR ` + structuredMetrics.workingCapital.toLocaleString(), 12, true);
      text(`${L.controlRisk}: EUR ` + structuredMetrics.controlRisk.toLocaleString(), 12, true);
    }

    section(L.recentAudits);

    if (reports.length === 0) {
      paragraph(L.noAudits);
    } else {
      for (const report of reports.slice(0, 30)) {
        const data = report.parsedData as any;

        ensureSpace(120);
        text(report.fileUrl, 13, true, rgb(0.05, 0.1, 0.2));
        text(`${L.client}: ${report.client?.name || L.noClient}`, 10, false, rgb(0.35, 0.35, 0.35));
        text(`${L.date}: ${new Date(report.createdAt).toLocaleString()}`, 10, false, rgb(0.35, 0.35, 0.35));
        text(`${L.leakageScore}: ${data?.leakage_score ?? L.notAvailable}/100`, 10);
        text(`${L.riskLevel}: ${data?.risk_level || L.insufficient}`, 10);
        text(`${L.estimatedSavings}: EUR ${data?.estimated_savings?.toLocaleString?.() || L.notAvailable}`, 10);

        if (report.internalNote) {
          paragraph(`${L.internalNote}: ${report.internalNote}`, 10);
        }

        y -= 8;
      }
    }

    y -= 16;

    if (workspaceOwner.reportFooter) {
      paragraph(workspaceOwner.reportFooter, 9);
      y -= 8;
    }

    paragraph(
      L.disclaimer,
      9
    );

    const pdfBytes = await pdfDoc.save();

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="effluxa-workspace-executive-report.pdf"`,
      },
    });
  } catch (error) {
    console.error("WORKSPACE PDF EXPORT ERROR:", error);
    return NextResponse.json({ error: "Failed to export workspace PDF." }, { status: 500 });
  }
}
