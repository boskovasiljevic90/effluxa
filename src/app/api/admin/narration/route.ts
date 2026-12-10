export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";

const TOKEN = "xdR9fgabnvUDbt_bt6XtE02AvchPiTGn";

export async function POST(req: NextRequest) {
  if (req.headers.get("x-narration-token") !== TOKEN) {
    return NextResponse.json({ error: "not authorised" }, { status: 401 });
  }
  const apiKey = (process.env.OPENAI_API_KEY || "").replace(/\\[rn]/g, "").trim();
  if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY missing" }, { status: 500 });
  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.slice(0, 4000) : "";
  const language = typeof body?.language === "string" ? body.language : "en";
  const speed = typeof body?.speed === "number" ? Math.min(1.3, Math.max(0.7, body.speed)) : 1;
  if (!text) return NextResponse.json({ error: "text required" }, { status: 400 });

  const voice = (process.env.EFFLUXA_ADVISOR_VOICE || "marin").trim();
  const model = (process.env.EFFLUXA_ADVISOR_TTS_MODEL || "gpt-4o-mini-tts").trim();
  const instructions =
    language === "de"
      ? "Sprich wie eine ruhige, glaubwürdige Finanzexpertin, die einem Kunden die Software Schritt für Schritt zeigt. Natürliches Hochdeutsch, freundlich, ruhiges Tempo, keine Werbung, keine Radiostimme."
      : language === "nl"
        ? "Spreek als een rustige, geloofwaardige financieel expert die een klant de software stap voor stap laat zien. Natuurlijk Nederlands, vriendelijk, rustig tempo, geen reclame."
        : "Speak like a calm, credible financial expert showing a client the software step by step. Clear British English, friendly, steady pace, no hype, no radio voice.";

  const response = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({ model, voice, input: text, response_format: "mp3", speed, instructions }),
  });
  if (!response.ok) {
    const detail = await response.text();
    return NextResponse.json({ error: "tts failed", status: response.status, detail: detail.slice(0, 300) }, { status: 500 });
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  return NextResponse.json({ voice, model, language, audio: buffer.toString("base64"), bytes: buffer.length });
}
