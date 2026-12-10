/**
 * Normalises jurisdiction-specific accounting exports into the canonical
 * delimited text that the deterministic ledger scan understands.
 *
 * Supported:
 *  - French FEC (Fichier des Écritures Comptables): pipe separated, headers
 *    JournalCode|JournalLib|EcritureNum|EcritureDate|...|Debit|Credit
 *  - German DATEV "Buchungsstapel" CSV export: semicolon separated, metadata
 *    line starting with EXTF, headers with Umsatz and Belegdatum
 *
 * Anything else is returned unchanged.
 */

const CANONICAL_HEADER = "vendor,invoice,date,amount,currency";

function csvCell(value: string) {
  const cleaned = String(value || "").replace(/\s+/g, " ").trim();
  return `"${cleaned.replace(/"/g, '""')}"`;
}

function splitDelimited(line: string, delimiter: string) {
  const cells: string[] = [];
  let current = "";
  let quoted = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        current += '"';
        index += 1;
        continue;
      }
      quoted = !quoted;
      continue;
    }
    if (character === delimiter && !quoted) {
      cells.push(current);
      current = "";
      continue;
    }
    current += character;
  }
  cells.push(current);
  return cells.map((cell) => cell.trim());
}

function parseDecimal(value: string) {
  const cleaned = String(value || "")
    .replace(/[^\d,.-]/g, "")
    .replace(/\.(?=\d{3}(\D|$))/g, "")
    .replace(",", ".");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

function isoFromCompact(value: string) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length !== 8) return "";
  const year = digits.slice(0, 4);
  const month = digits.slice(4, 6);
  const day = digits.slice(6, 8);
  const candidate = `${year}-${month}-${day}`;
  return Number.isNaN(new Date(candidate).getTime()) ? "" : candidate;
}

function isoFromGerman(value: string) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length !== 8) return "";
  const day = digits.slice(0, 2);
  const month = digits.slice(2, 4);
  const year = digits.slice(4, 8);
  const candidate = `${year}-${month}-${day}`;
  return Number.isNaN(new Date(candidate).getTime()) ? "" : candidate;
}

function indexOfHeader(headers: string[], candidates: string[]) {
  // Candidate order is priority order: the first matching column name wins,
  // so a free-text description beats an account number when both exist.
  for (const candidate of candidates) {
    for (let index = 0; index < headers.length; index += 1) {
      if (headers[index].toLowerCase().includes(candidate)) return index;
    }
  }
  return -1;
}

function toCsv(rows: string[][]) {
  return [CANONICAL_HEADER, ...rows.map((row) => row.map(csvCell).join(","))].join("\n");
}

export function normalizeAccountingText(text: string): { text: string; format: "fec" | "datev" | "none" } {
  if (!text) return { text, format: "none" };
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 2) return { text, format: "none" };

  // French FEC: pipe separated with a fixed header
  const fecHeader = lines.find((line) => /JournalCode\|JournalLib\|EcritureNum\|EcritureDate/i.test(line));
  if (fecHeader) {
    const headers = splitDelimited(fecHeader, "|");
    const vendorIndex = indexOfHeader(headers, ["ecriturelib", "comptelib", "compauxlib"]);
    const invoiceIndex = indexOfHeader(headers, ["pieceref"]);
    const dateIndex = indexOfHeader(headers, ["ecrituredate", "piecedate"]);
    const debitIndex = indexOfHeader(headers, ["debit"]);
    const creditIndex = indexOfHeader(headers, ["credit"]);
    if (debitIndex >= 0 || creditIndex >= 0) {
      const rows: string[][] = [];
      for (const line of lines) {
        if (line === fecHeader) continue;
        const cells = splitDelimited(line, "|");
        if (cells.length < headers.length - 1) continue;
        const debit = debitIndex >= 0 ? parseDecimal(cells[debitIndex]) || 0 : 0;
        const credit = creditIndex >= 0 ? parseDecimal(cells[creditIndex]) || 0 : 0;
        const amount = Math.abs(debit - credit);
        if (!amount) continue;
        rows.push([
          vendorIndex >= 0 ? cells[vendorIndex] : "",
          invoiceIndex >= 0 ? cells[invoiceIndex] : "",
          dateIndex >= 0 ? isoFromCompact(cells[dateIndex]) : "",
          amount.toFixed(2),
          "EUR",
        ]);
      }
      if (rows.length) return { text: toCsv(rows), format: "fec" };
    }
  }

  // German DATEV: semicolon separated, metadata line starting with EXTF
  const datevHeaderIndex = lines.findIndex((line) => /Umsatz/i.test(line) && /Belegdatum/i.test(line));
  if (datevHeaderIndex >= 0) {
    const headers = splitDelimited(lines[datevHeaderIndex], ";");
    const amountIndex = indexOfHeader(headers, ["umsatz"]);
    const vendorIndex = indexOfHeader(headers, ["buchungstext", "gegenkonto"]);
    const invoiceIndex = indexOfHeader(headers, ["belegfeld 1", "belegfeld1", "belegfeld"]);
    const dateIndex = indexOfHeader(headers, ["belegdatum"]);
    if (amountIndex >= 0) {
      const rows: string[][] = [];
      for (let index = datevHeaderIndex + 1; index < lines.length; index += 1) {
        const cells = splitDelimited(lines[index], ";");
        if (cells.length <= amountIndex) continue;
        const amount = parseDecimal(cells[amountIndex]);
        if (!amount) continue;
        rows.push([
          vendorIndex >= 0 ? cells[vendorIndex] : "",
          invoiceIndex >= 0 ? cells[invoiceIndex] : "",
          dateIndex >= 0 ? isoFromGerman(cells[dateIndex]) : "",
          Math.abs(amount).toFixed(2),
          "EUR",
        ]);
      }
      if (rows.length) return { text: toCsv(rows), format: "datev" };
    }
  }

  return { text, format: "none" };
}
