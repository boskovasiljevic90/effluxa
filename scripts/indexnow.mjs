// Ping IndexNow (Bing, Yandex, Seznam, Naver) with every URL from the live sitemap.
// Usage: node scripts/indexnow.mjs
import fs from "node:fs";

const HOST = "www.effluxa.com";
const key = fs.readFileSync("public/indexnow-key.txt", "utf8").trim();
const keyLocation = `https://${HOST}/indexnow-key.txt`;

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then((r) => r.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(`https://${HOST}`));
if (!urlList.length) {
  console.error("No URLs found in sitemap");
  process.exit(1);
}

const body = { host: HOST, key, keyLocation, urlList };
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status}`);
if (!res.ok) process.exit(1);
