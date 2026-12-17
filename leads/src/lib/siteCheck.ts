import type { SiteCheck } from "./types";

const SOCIAL_HOSTS = [
  "facebook.com", "fb.com", "fb.me", "instagram.com", "linktr.ee", "linkin.bio",
  "yelp.com", "nextdoor.com", "tiktok.com", "x.com", "twitter.com",
];
// Google shut down Business Profile sites in 2024; those links now go nowhere.
const DEAD_HOSTS = ["business.site"];

const hostMatches = (host: string, list: string[]) =>
  list.some((h) => host === h || host.endsWith(`.${h}`));

export const NO_SITE: SiteCheck = { kind: "none", score: 3, reason: "No website", issue: null };

/** Classifies a website URL without fetching it. Returns null if it needs a fetch. */
export function classifyUrl(url: string | null | undefined): SiteCheck | null {
  if (!url) return NO_SITE;
  let host: string;
  try {
    const u = new URL(url);
    if (u.protocol !== "http:" && u.protocol !== "https:") return NO_SITE;
    host = u.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return NO_SITE;
  }
  if (hostMatches(host, DEAD_HOSTS)) {
    return { kind: "none", score: 3, reason: "Dead Google site", issue: null };
  }
  if (hostMatches(host, SOCIAL_HOSTS)) {
    const label = host.includes("facebook") || host.startsWith("fb.") ? "Facebook only" : "Social page only";
    return { kind: "social", score: 2, reason: label, issue: null };
  }
  // Never fetch private or local addresses, whatever a listing says.
  if (host === "localhost" || /^[\d.]+$/.test(host) || host.includes(":")) return NO_SITE;
  return null;
}

/** Grades a fetched homepage. Exported for tests. */
export function gradePage(finalUrl: string, status: number, html: string): SiteCheck {
  if (status >= 400) {
    return { kind: "outdated", score: 1, reason: "Site shows an error", issue: "was showing an error page when I tried it" };
  }
  if (finalUrl.startsWith("http:")) {
    return { kind: "outdated", score: 1, reason: "No HTTPS", issue: `shows a "Not secure" warning in the browser` };
  }
  if (!/<meta[^>]+name\s*=\s*["']?viewport/i.test(html)) {
    return { kind: "outdated", score: 1, reason: "Not mobile-friendly", issue: "is hard to use on a phone" };
  }
  return { kind: "ok", score: 0, reason: "Has a working site", issue: null };
}

export async function checkSite(url: string | null | undefined): Promise<SiteCheck> {
  const quick = classifyUrl(url);
  if (quick) return quick;
  try {
    const res = await fetch(url!, {
      redirect: "follow",
      signal: AbortSignal.timeout(6000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; 336SitesLeadCheck/1.0)" },
    });
    // Only the <head> matters; cap the read so a huge page can't stall a search.
    const html = (await res.text()).slice(0, 300_000);
    return gradePage(res.url || url!, res.status, html);
  } catch {
    return { kind: "outdated", score: 1, reason: "Site didn't load", issue: "wouldn't load when I tried it" };
  }
}
