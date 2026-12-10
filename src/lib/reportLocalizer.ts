import OpenAI from "openai";

/**
 * Localises the human-readable parts of an audit report into German or Dutch.
 *
 * The audit engine writes rule titles, descriptions and summaries in English.
 * Instead of duplicating every rule in three languages, one structured pass
 * translates only the visible strings, while numbers, currencies, vendor names,
 * invoice references and IDs are preserved exactly.
 */

const TARGETS: Record<string, string> = {
  German: "German",
  Dutch: "Dutch",
};

type StringSlot = { set: (value: string) => void; get: () => string };

function collectSlots(report: Record<string, unknown>): StringSlot[] {
  const slots: StringSlot[] = [];

  function addStringField(container: Record<string, unknown>, key: string) {
    const value = container[key];
    if (typeof value === "string" && value.trim()) {
      slots.push({
        get: () => String(container[key] ?? ""),
        set: (next: string) => {
          container[key] = next;
        },
      });
    }
  }

  function addStringArray(container: Record<string, unknown>, key: string) {
    const value = container[key];
    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (typeof item === "string" && item.trim()) {
          slots.push({
            get: () => String((container[key] as string[])[index] ?? ""),
            set: (next: string) => {
              (container[key] as string[])[index] = next;
            },
          });
        }
      });
    }
  }

  addStringField(report, "executive_summary");
  addStringField(report, "cfo_summary");
  ["key_findings", "quick_wins", "recommendations", "cashflow_observations", "duplicate_payment_risks"].forEach((key) =>
    addStringArray(report, key)
  );

  const findings = report.findings;
  if (Array.isArray(findings)) {
    findings.forEach((finding) => {
      if (finding && typeof finding === "object") {
        const record = finding as Record<string, unknown>;
        addStringField(record, "title");
        addStringField(record, "description");
        addStringField(record, "recommendedAction");
      }
    });
  }

  const anomalies = report.anomalies;
  if (Array.isArray(anomalies)) {
    anomalies.forEach((item) => {
      if (item && typeof item === "object") {
        const record = item as Record<string, unknown>;
        addStringField(record, "item");
        addStringField(record, "reason");
      }
    });
  }

  const topVendors = report.top_vendors;
  if (Array.isArray(topVendors)) {
    topVendors.forEach((item) => {
      if (item && typeof item === "object") {
        addStringField(item as Record<string, unknown>, "reason");
      }
    });
  }

  const categories = report.high_cost_categories;
  if (Array.isArray(categories)) {
    categories.forEach((item) => {
      if (item && typeof item === "object") {
        addStringField(item as Record<string, unknown>, "reason");
      }
    });
  }

  return slots;
}

export async function localizeReportData(
  report: Record<string, unknown>,
  language: string
): Promise<Record<string, unknown>> {
  const target = TARGETS[language];
  if (!target || !process.env.OPENAI_API_KEY) return report;

  const slots = collectSlots(report);
  if (!slots.length) return report;

  const texts = slots.map((slot) => slot.get());

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model: process.env.EFFLUXA_REPORT_LOCALIZER_MODEL || "gpt-4.1-mini",
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            `You translate audit-report text into ${target}. ` +
            "Keep every number, amount, currency code, date, vendor name, invoice reference and identifier exactly as it is. " +
            "Use the financial terminology native to that language (for German: Befund, Leckage-Score, Betrag im Risiko, Bankdatenänderung; " +
            "for Dutch: bevinding, lekkagescore, bedrag op het spel, wijziging bankgegevens). " +
            "Do not add or remove findings, do not change the meaning, do not add marketing. " +
            'Return JSON in the shape {"translations": string[]} with the same number of items and the same order as the input array.',
        },
        {
          role: "user",
          content: JSON.stringify({ translations: texts }),
        },
      ],
    });

    const raw = response.choices?.[0]?.message?.content || "";
    const parsed = JSON.parse(raw) as { translations?: unknown };
    const translations = Array.isArray(parsed.translations) ? parsed.translations : [];
    if (translations.length !== slots.length) return report;

    slots.forEach((slot, index) => {
      const value = translations[index];
      if (typeof value === "string" && value.trim()) slot.set(value);
    });

    return report;
  } catch (error) {
    console.warn("REPORT LOCALIZER FALLBACK:", (error as Error)?.message);
    return report;
  }
}
