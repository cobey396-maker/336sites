import type { FoundPlace, LineType, Lookup, SiteCheck } from "./types";
import { formatUS } from "./phone";

// Fake data for trying the app before adding API keys. Phones use 555-01xx,
// a range reserved for fiction, and websites use the reserved .example domain.

const PREFIXES = [
  "Gate City", "Piedmont", "Triad", "Carolina", "Blue Ridge", "Summit", "Oak Ridge", "Friendly Ave",
  "Elm Street", "Lake Brandt", "Guilford", "Yadkin", "Forsyth", "Haw River", "Old Salem", "Jamestown",
  "Kernersville", "Sedgefield",
];
const SUFFIXES = ["Co.", "Pros", "& Sons", "Services", "LLC", "Group"];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const title = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function demoPlaces(niche: string, city: string): FoundPlace[] {
  const base = `${slug(niche)}:${slug(city)}`;
  const n = 14 + (hash(base) % 5);
  return Array.from({ length: n }, (_, i) => {
    const h = hash(`${base}:${i}`);
    const name = `${PREFIXES[(h + i) % PREFIXES.length]} ${title(niche.replace(/s$/i, ""))} ${SUFFIXES[h % SUFFIXES.length]}`;
    const e164 = `+1336555${String(100 + ((h >>> 3) % 100)).padStart(4, "0")}`;
    const site = h % 4;
    const website =
      site === 0 ? null : site === 1 ? `https://facebook.com/${slug(name)}` : `https://${slug(name)}.example`;
    return {
      placeId: `demo:${base}:${i}`,
      name,
      phoneE164: h % 11 === 0 ? null : e164,
      phoneDisplay: h % 11 === 0 ? null : formatUS(e164),
      address: `${100 + (h % 900)} Main St, ${city}`,
      website,
      mapsUrl: null,
    };
  });
}

export function demoSiteCheck(url: string): SiteCheck {
  const options: SiteCheck[] = [
    { kind: "outdated", score: 1, reason: "No HTTPS", issue: `shows a "Not secure" warning in the browser` },
    { kind: "outdated", score: 1, reason: "Not mobile-friendly", issue: "is hard to use on a phone" },
    { kind: "ok", score: 0, reason: "Has a working site", issue: null },
  ];
  return options[hash(url) % options.length];
}

export function demoLookup(e164: string): Lookup {
  const r = hash(e164) % 20;
  const lineType: LineType = r < 10 ? "mobile" : r < 16 ? "landline" : r < 19 ? "voip" : "unknown";
  const carriers: Record<LineType, string | null> = {
    mobile: "Demo Wireless", landline: "Demo Telephone", voip: "Demo VoIP", tollfree: null, unknown: null,
  };
  return { lineType, rawType: `demo-${lineType}`, carrier: carriers[lineType] };
}
