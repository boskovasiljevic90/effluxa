import { buildLegacyReport } from "../audit-v2/build-report";
import { extractFinancialData } from "../audit-v2/extractor";
import { runReasoningCrossCheck } from "../audit-v2/reasoning";
import { localizeReportData } from "@/lib/reportLocalizer";
import { runDeterministicRules } from "../audit-v2/rules";
import { scoreFindings } from "../audit-v2/scoring";
import { verifyFindings } from "../audit-v2/verifier";
import { mergeLedgerFindings, scanLedgerRows } from "../ledgerScan";
import type { AuditV2Result } from "../audit-v2/types";
import { buildFastTextData, hasFastTextCoverage } from "./fast-text";
import { createV3ExtractionOptions } from "./routing";

export async function runAuditV3({
  file,
  fileName,
  financialText,
  language = "English",
}: {
  file: File;
  fileName: string;
  financialText?: string;
  language?: string;
}): Promise<AuditV2Result> {
  const fastTextData = buildFastTextData(financialText || "", fileName);
  const fastTextPath = Boolean(fastTextData && hasFastTextCoverage(fastTextData));
  const extractionOptions = createV3ExtractionOptions(financialText || "");

  if (fastTextPath && fastTextData) {
    // The validated text-native layout is complete enough to avoid AI
    // transcription entirely. This is the sub-30-second V3 path; documents
    // that do not meet the coverage gate keep the format-adaptive AI fallback.
    extractionOptions.skipPasses = [
      "invoice-ledger",
      "payments-and-controls",
      "working-capital-and-kpis",
      "opex-people-and-assets",
      "financing-and-related-parties",
    ];
    extractionOptions.seedData = fastTextData;
  }

  const extractedData = await extractFinancialData({
    file,
    fileName,
    financialText,
    language,
    options: extractionOptions,
  });
  const engineFindings = verifyFindings(runDeterministicRules(extractedData));
  // Deterministic re-check of the raw rows catches duplicate invoices that the
  // extraction pass may have collapsed into a single record.
  const scannedFindings = scanLedgerRows({ language, financialText: financialText || "", fileName });
  const mergedFindings = mergeLedgerFindings(engineFindings, scannedFindings);
  const findings = verifyFindings(mergedFindings);
  const deterministicScan = {
    scanFound: scannedFindings.length,
    mergedIn: mergedFindings.length - engineFindings.length,
    engineFound: engineFindings.length,
    finalCount: findings.length,
  };
  const metrics = scoreFindings(findings);
  const reasoning = await runReasoningCrossCheck({
    data: extractedData,
    findings,
    metrics,
    useAi: false,
  });

  return {
    deterministicScan,
    analysisVersion: "3.0",
    analysisPath: fastTextPath ? "fast_text" : "routed_ai",
    extractedData,
    findings,
    metrics,
    executiveSummary: reasoning.summary || `Effluxa identified ${findings.length} verified review item(s) from the uploaded document.`,
    cfoSummary: reasoning.cfoSummary || "Validate the evidence and quantify the financial impact before taking action.",
    reasoningThemes: reasoning.themes,
    recommendedActions: reasoning.actions,
  };
}

export async function analyzeAuditV3(args: {
  file: File;
  fileName: string;
  financialText?: string;
  language?: string;
}) {
  const result = await runAuditV3(args);
  const report = buildLegacyReport(result, {
    fileName: args.fileName,
    financialText: args.financialText,
  });
  return localizeReportData(report as unknown as Record<string, unknown>, args.language || "English") as unknown as typeof report;
}

export { createV3ExtractionOptions, getV3RoutingStats, routeFinancialTextV3 } from "./routing";
export { canUseFastTextPath, hasFastTextCoverage } from "./fast-text";
