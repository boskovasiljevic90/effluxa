"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Papa from "papaparse";

type Row = Record<string, string>;

type Mapping = {
  name: string;
  cost: string;
  seats: string;
  users: string;
  category: string;
};

type Entry = {
  rawName: string;
  name: string;
  vendor: string;
  monthlyCost: number;
  seats: number | null;
  users: number | null;
  category: string;
};

const NAME_HINTS = ["service", "tool", "software", "app", "vendor", "product", "subscription", "name"];
const COST_HINTS = ["monthly", "cost", "price", "amount", "spend", "total"];
const SEAT_HINTS = ["seats", "licenses", "licences", "quantity", "qty"];
const USER_HINTS = ["active users", "users", "used", "active", "utilised", "utilized"];
const CATEGORY_HINTS = ["category", "type", "group", "function"];

const CATEGORY_KEYWORDS: Array<[string, RegExp]> = [
  ["Team chat", /slack|teams|mattermost|discord|google chat|chime/i],
  ["Video meetings", /zoom|meet|webex|whereby|bluejeans|goto ?meeting/i],
  ["File storage", /dropbox|onedrive|google drive|box\b|sharepoint|egnyte/i],
  ["Project management", /asana|monday|jira|trello|clickup|wrike|basecamp|notion/i],
  ["CRM", /salesforce|hubspot|pipedrive|zoho crm|freshsales|copper/i],
  ["Email marketing", /mailchimp|brevo|sendinblue|klaviyo|activecampaign|constant contact/i],
  ["Accounting", /quickbooks|xero|sage|freshbooks|wave\b|zoho books|datev/i],
  ["Design", /figma|adobe|canva|sketch|invision/i],
  ["HR and payroll", /bamboohr|gusto|personio|hibob|deel|rippling/i],
  ["Support desk", /zendesk|intercom|freshdesk|front\b|helpscout/i],
  ["Analytics", /mixpanel|amplitude|hotjar|matomo|fullstory/i],
  ["Documentation", /confluence|notion|slab|coda|gitbook/i],
];

function pick(headers: string[], hints: string[], exclude: string[] = []) {
  const lowered = headers.map((h) => h.toLowerCase());
  for (const hint of hints) {
    for (let i = 0; i < lowered.length; i += 1) {
      if (exclude.includes(headers[i])) continue;
      if (lowered[i].includes(hint)) return headers[i];
    }
  }
  return "";
}

function toNumber(value: string) {
  if (!value) return null;
  const cleaned = value.replace(/[^\d.,-]/g, "").replace(/(\d)\.(\d{3})(?=\D|$)/g, "$1$2").replace(",", ".");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

function detectCategory(name: string, fallback: string) {
  const search = `${name} ${fallback}`;
  for (const [label, pattern] of CATEGORY_KEYWORDS) {
    if (pattern.test(search)) return label;
  }
  return fallback ? "Other" : "Uncategorised";
}

function money(value: number) {
  try {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
  } catch {
    return value.toFixed(0);
  }
}

type OverlapGroup = {
  category: string;
  entries: Entry[];
  monthly: number;
  reviewable: number;
};

export default function SoftwareOverlapScannerClient() {
  const [fileName, setFileName] = useState("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<Row[]>([]);
  const [mapping, setMapping] = useState<Mapping>({ name: "", cost: "", seats: "", users: "", category: "" });
  const [error, setError] = useState("");
  const [scanned, setScanned] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File | null) {
    if (!file) return;
    setError("");
    setScanned(false);
    setFileName(file.name);

    Papa.parse<Row>(file, {
      header: true,
      skipEmptyLines: "greedy",
      complete: (result) => {
        const fields = (result.meta.fields || []).filter(Boolean);
        if (fields.length === 0 || result.data.length === 0) {
          setError("No header row found. Export the subscription list as CSV with column names in the first row.");
          return;
        }
        setHeaders(fields);
        setRows(result.data.slice(0, 5000));
        setMapping({
          name: pick(fields, NAME_HINTS),
          cost: pick(fields, COST_HINTS),
          seats: pick(fields, SEAT_HINTS),
          users: pick(fields, USER_HINTS),
          category: pick(fields, CATEGORY_HINTS),
        });
      },
      error: () => setError("The CSV could not be read. Try exporting it as UTF-8 CSV."),
    });
  }

  const entries = useMemo<Entry[]>(() => {
    if (!mapping.name || !mapping.cost) return [];
    const list: Entry[] = [];
    for (const row of rows) {
      const rawName = String(row[mapping.name] || "").trim();
      const cost = toNumber(String(row[mapping.cost] || ""));
      if (!rawName || cost === null || cost <= 0) continue;
      const seats = mapping.seats ? toNumber(String(row[mapping.seats] || "")) : null;
      const users = mapping.users ? toNumber(String(row[mapping.users] || "")) : null;
      const categoryFallback = mapping.category ? String(row[mapping.category] || "").trim() : "";
      list.push({
        rawName,
        name: rawName,
        vendor: rawName.split(/[-,–|]/)[0].trim(),
        monthlyCost: cost,
        seats: seats && seats > 0 ? seats : null,
        users: users !== null && users >= 0 ? users : null,
        category: detectCategory(rawName, categoryFallback),
      });
    }
    return list;
  }, [mapping, rows]);

  const analysis = useMemo(() => {
    const monthly = entries.reduce((sum, e) => sum + e.monthlyCost, 0);
    const groups = new Map<string, Entry[]>();
    for (const entry of entries) {
      const bucket = groups.get(entry.category);
      if (bucket) bucket.push(entry);
      else groups.set(entry.category, [entry]);
    }

    const overlaps: OverlapGroup[] = [];
    for (const [category, list] of groups) {
      if (list.length < 2) continue;
      const sorted = [...list].sort((a, b) => b.monthlyCost - a.monthlyCost);
      // Conservative: only the smaller duplicates are counted as reviewable.
      const reviewable = sorted.slice(1).reduce((sum, e) => sum + e.monthlyCost, 0);
      overlaps.push({ category, entries: sorted, monthly: sorted.reduce((s, e) => s + e.monthlyCost, 0), reviewable });
    }
    overlaps.sort((a, b) => b.reviewable - a.reviewable);

    const seatWaste = entries
      .filter((e) => e.seats && e.users !== null && e.seats > e.users * 1.25)
      .map((e) => {
        const wasted = (e.seats as number) - (e.users as number);
        const perSeat = e.monthlyCost / (e.seats as number);
        return { entry: e, wasted, monthly: wasted * perSeat };
      })
      .sort((a, b) => b.monthly - a.monthly);

    return {
      monthly,
      annual: monthly * 12,
      overlaps,
      overlapMonthly: overlaps.reduce((sum, g) => sum + g.reviewable, 0),
      seatWaste,
      seatMonthly: seatWaste.reduce((sum, s) => sum + s.monthly, 0),
    };
  }, [entries]);

  const ready = entries.length > 0;

  return (
    <div>
      {rows.length === 0 ? (
        <div
          className="upload-drop"
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            handleFile(event.dataTransfer.files?.[0] || null);
          }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv"
            hidden
            onChange={(event) => handleFile(event.target.files?.[0] || null)}
          />
          <div className="upload-drop-icon" aria-hidden="true">↑</div>
          <div className="upload-drop-title">Drop a software subscription export (CSV)</div>
          <div className="upload-drop-hint">
            Runs entirely in your browser. The file is not uploaded and not sent to an AI model.
          </div>
        </div>
      ) : null}

      {error ? <div className="instant-error">{error}</div> : null}

      {headers.length > 0 ? (
        <div style={{ marginTop: "24px" }}>
          <div className="dash-upload-grid" style={{ gap: "14px" }}>
            {([
              ["Tool name column", "name"],
              ["Monthly cost column", "cost"],
              ["Seats column", "seats"],
              ["Active users column", "users"],
            ] as Array<[string, keyof Mapping]>).map(([label, field]) => (
              <div key={field}>
                <label className="tool-label" htmlFor={`map-${field}`}>{label}</label>
                <select
                  id={`map-${field}`}
                  className="tool-select"
                  value={mapping[field]}
                  onChange={(event) => setMapping({ ...mapping, [field]: event.target.value })}
                >
                  <option value="">{field === "seats" || field === "users" ? "Not in this file" : "Select…"}</option>
                  {headers.map((header) => (
                    <option key={header} value={header}>{header}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "10px", color: "#94a3b8", fontSize: "13px" }}>
            {fileName} · {entries.length} subscription(s) read locally
          </div>

          {ready ? (
            <>
              <div className="instant-stats" style={{ marginTop: "20px" }}>
                {[
                  ["Monthly spend", money(analysis.monthly)],
                  ["Overlapping tools", String(analysis.overlaps.length)],
                  ["Reviewable overlap", money(analysis.overlapMonthly)],
                  ["Seat waste", analysis.seatMonthly > 0 ? money(analysis.seatMonthly) : "—"],
                ].map(([label, value]) => (
                  <div key={label} className="instant-stat">
                    <div className="instant-stat-label">{label}</div>
                    <div className="instant-stat-value">{value}</div>
                  </div>
                ))}
              </div>

              {analysis.overlaps.length > 0 ? (
                <div style={{ display: "grid", gap: "12px", marginTop: "20px" }}>
                  {analysis.overlaps.slice(0, 10).map((group) => (
                    <div key={group.category} className="instant-finding">
                      <div className="instant-finding-top">
                        <span className="instant-badge instant-badge-high">{group.entries.length} tools</span>
                        <span className="instant-finding-category">{group.category}</span>
                        <span className="instant-finding-amount">{money(group.reviewable)}/mo reviewable</span>
                      </div>
                      <p style={{ marginTop: "8px" }}>
                        {group.entries.map((entry) => `${entry.name} (${money(entry.monthlyCost)}/mo)`).join(" · ")}
                      </p>
                      <div className="instant-finding-meta">
                        Overlap is a review signal. Confirm with each owner before cancelling anything, and check contract
                        terms and renewal dates.
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ marginTop: "18px", color: "#cbd5e1", lineHeight: 1.7 }}>
                  No category overlap was detected with the selected columns. Check that the tool names are in the file
                  and that the mapping is correct before concluding the stack is clean.
                </p>
              )}

              {analysis.seatWaste.length > 0 ? (
                <div style={{ marginTop: "22px" }}>
                  <div className="subsection-label">Unused seats</div>
                  <div className="finding-instance-list">
                    {analysis.seatWaste.slice(0, 8).map((item) => (
                      <div key={item.entry.name} className="finding-instance">
                        <span>{item.entry.name}: {item.entry.seats} seats, {item.entry.users} active</span>
                        <span>{money(item.monthly)}/mo</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </>
          ) : null}

          <div className="instant-paywall" style={{ marginTop: "26px" }}>
            <div>
              <p className="eyebrow" style={{ color: "#c7d2fe" }}>What a spreadsheet cannot see</p>
              <h3 style={{ fontSize: "24px", fontWeight: 950, marginTop: "8px" }}>
                Overlap is one of 32 leakage patterns
              </h3>
              <p style={{ color: "#cbd5e1", marginTop: "10px", lineHeight: 1.7 }}>
                This tool compares names and categories in one file. Effluxa also checks duplicate invoices, price
                increases, vendor bank-detail changes, overtime, inventory and cash pressure, with the source evidence
                behind every finding.
              </p>
            </div>
            <div className="instant-paywall-actions">
              <Link href="/instant">
                <button className="primary-button" style={{ width: "100%", padding: "16px 22px" }}>
                  Run the full free check
                </button>
              </Link>
              <Link href="/signup?plan=full_audit">
                <button className="primary-button" style={{ width: "100%", padding: "16px 22px", background: "rgba(255,255,255,0.055)", border: "1px solid rgba(148,163,184,0.28)" }}>
                  Unlock a full audit — €149
                </button>
              </Link>
            </div>
          </div>

          <button
            type="button"
            className="instant-ghost"
            style={{ marginTop: "16px" }}
            onClick={() => {
              setRows([]); setHeaders([]); setFileName(""); setScanned(true);
            }}
          >
            Check another file
          </button>
        </div>
      ) : null}
    </div>
  );
}
