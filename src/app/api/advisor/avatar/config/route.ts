import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * D-ID's client key is origin-restricted and designed for browser use. The
 * private D-ID API key never leaves the server; this endpoint exposes only the
 * public agent connection details when the provider is configured.
 */
export async function POST() {
  const agentId = process.env.D_ID_AGENT_ID?.trim();
  const clientKey = process.env.D_ID_CLIENT_KEY?.trim();

  if (!agentId || !clientKey || process.env.D_ID_ADVISOR_ENABLED === "false") {
    return NextResponse.json({
      configured: false,
      provider: "none",
    });
  }

  return NextResponse.json({
    configured: true,
    provider: "did",
    agentId,
    clientKey,
  });
}
