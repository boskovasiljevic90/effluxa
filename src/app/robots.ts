import type { MetadataRoute } from "next";

const DISALLOW = ["/dashboard", "/api", "/share", "/client-share", "/reset-password", "/partner", "/checkout", "/billing", "/unsubscribe"];
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bingbot",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.effluxa.com";

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      // Explicit allow entries for AI search/answer crawlers (they inherit the same rules, listed for clarity).
      { userAgent: AI_AGENTS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
