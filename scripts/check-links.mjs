#!/usr/bin/env node
// Checks every outside link in data/*.json (slides, notebooks, forms, Discord)
// and reports the ones that are gone or that ask visitors to sign in. Google
// files that get un-shared send people to a login page instead of a 404, so
// those count as problems too.
//
//   npm run check-links
//
// Runs weekly on GitHub (.github/workflows/links.yml). Exits with 1 when a link
// is broken or private, so a failed run emails the repo owner. Links it can't
// reach at all (timeouts, rate limits) are listed as warnings and don't fail it.
import { appendFileSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const DATA = join(ROOT, "data");
// Sites that block automated checks no matter what; a person checks these.
const SKIP_HOSTS = new Set(["www.instagram.com", "instagram.com"]);
const CONCURRENCY = 4;

// Every data file, plus the club links (form, Discord, Instagram) in lib/site.ts.
const SOURCES = [
  ...readdirSync(DATA).filter((f) => f.endsWith(".json")).map((f) => join("data", f)),
  join("lib", "site.ts"),
];
const found = new Map();
for (const file of SOURCES) {
  const text = readFileSync(join(ROOT, file), "utf8");
  for (const [url] of text.matchAll(/https?:\/\/[^\s"'`<>)\\]+/g)) {
    if (!found.has(url)) found.set(url, new Set());
    found.get(url).add(file);
  }
}

const isLogin = (u) => u.hostname === "accounts.google.com" || u.pathname.includes("ServiceLogin");

async function check(url) {
  let current = new URL(url);
  if (SKIP_HOSTS.has(current.hostname)) return { state: "skipped" };
  try {
    for (let hop = 0; hop < 8; hop++) {
      const res = await fetch(current, {
        redirect: "manual",
        headers: { "user-agent": "Mozilla/5.0 (link check for the Westwood AI Club website)" },
        signal: AbortSignal.timeout(20_000),
      });
      await res.body?.cancel();
      if (res.status >= 300 && res.status < 400) {
        const next = res.headers.get("location");
        if (!next) return { state: "unknown", detail: `${res.status} with no location` };
        current = new URL(next, current);
        if (isLogin(current)) return { state: "private", detail: "asks visitors to sign in" };
        continue;
      }
      if (res.ok) return { state: "ok" };
      if (res.status === 404 || res.status === 410) return { state: "broken", detail: `${res.status} not found` };
      // Google answers un-shared files with 401/403; other sites often send 403 to any bot.
      if ((res.status === 401 || res.status === 403) && current.hostname.endsWith("google.com")) {
        return { state: "private", detail: `${res.status} access denied` };
      }
      return { state: "unknown", detail: `HTTP ${res.status}` };
    }
    return { state: "unknown", detail: "too many redirects" };
  } catch (error) {
    return { state: "unknown", detail: [error.cause?.code, error.cause?.message ?? error.message].filter(Boolean).join(": ") };
  }
}

const urls = [...found.keys()];
const results = new Map();
let next = 0;
async function worker() {
  while (next < urls.length) {
    const url = urls[next++];
    let result = await check(url);
    // One retry for flaky failures before calling it unknown.
    if (result.state === "unknown") result = await check(url);
    results.set(url, result);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const by = (state) => urls.filter((u) => results.get(u).state === state);
const problems = [...by("broken"), ...by("private")];
const unknown = by("unknown");
const line = (u) => `- ${u} (${results.get(u).detail}) in ${[...found.get(u)].join(", ")}`;

console.log(`Checked ${urls.length} links: ${by("ok").length} ok, ${problems.length} problems, ${unknown.length} couldn't check, ${by("skipped").length} skipped.`);
if (problems.length) console.log(`\nProblems:\n${problems.map(line).join("\n")}`);
if (unknown.length) console.log(`\nCouldn't check (not counted as failures):\n${unknown.map(line).join("\n")}`);

if (process.env.GITHUB_STEP_SUMMARY) {
  const summary = [
    `## Link check`,
    `Checked ${urls.length} links: ${by("ok").length} ok, ${problems.length} problems, ${unknown.length} couldn't check.`,
    problems.length ? `### Fix these\nRe-share the file as "Anyone with the link can view", or update the link in the data file.\n\n${problems.map(line).join("\n")}` : "",
    unknown.length ? `### Couldn't check\n${unknown.map(line).join("\n")}` : "",
  ].join("\n\n");
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
}

process.exit(problems.length ? 1 : 0);
