import { describe, expect, it } from "vitest";
import { toE164, formatUS } from "@/lib/phone";
import { classifyUrl, gradePage } from "@/lib/siteCheck";
import { mapLineType } from "@/lib/lookup";
import { smsHref } from "@/lib/sms";
import { opener } from "@/lib/templates";
import { createSession, verifySession } from "@/lib/session";
import { mapLimit } from "@/lib/pool";
import { demoPlaces } from "@/lib/demo";

describe("phone numbers", () => {
  it("prefers Google's international format", () => {
    expect(toE164("+1 336-555-0123", "(336) 555-0123")).toBe("+13365550123");
  });
  it("falls back to the national format", () => {
    expect(toE164(null, "(336) 555-0123")).toBe("+13365550123");
    expect(toE164(undefined, "1-336-555-0123")).toBe("+13365550123");
  });
  it("gives up on junk", () => {
    expect(toE164(null, "555-0123")).toBeNull();
    expect(toE164(null, null)).toBeNull();
  });
  it("formats for display", () => {
    expect(formatUS("+13365550123")).toBe("(336) 555-0123");
  });
});

describe("site scoring", () => {
  it("scores no website highest", () => {
    expect(classifyUrl(null)).toMatchObject({ kind: "none", score: 3 });
    expect(classifyUrl("")).toMatchObject({ kind: "none", score: 3 });
  });
  it("treats social pages as a 2", () => {
    expect(classifyUrl("https://www.facebook.com/smithroofing")).toMatchObject({ kind: "social", score: 2, reason: "Facebook only" });
    expect(classifyUrl("https://m.facebook.com/x")).toMatchObject({ kind: "social" });
    expect(classifyUrl("https://linktr.ee/x")).toMatchObject({ kind: "social", reason: "Social page only" });
  });
  it("treats dead Google Business sites as no site", () => {
    expect(classifyUrl("https://smith-roofing.business.site/")).toMatchObject({ kind: "none", score: 3 });
  });
  it("never fetches local or IP addresses", () => {
    expect(classifyUrl("http://localhost:3000")).toMatchObject({ kind: "none" });
    expect(classifyUrl("http://169.254.169.254/latest")).toMatchObject({ kind: "none" });
    expect(classifyUrl("file:///etc/passwd")).toMatchObject({ kind: "none" });
  });
  it("leaves normal sites for a fetch", () => {
    expect(classifyUrl("https://smithroofing.com")).toBeNull();
    // A domain that merely contains a social name isn't social.
    expect(classifyUrl("https://notfacebook.com")).toBeNull();
  });
  const modern = '<html><head><meta name="viewport" content="width=device-width"></head></html>';
  it("grades a fetched page", () => {
    expect(gradePage("https://a.com/", 200, modern)).toMatchObject({ kind: "ok", score: 0 });
    expect(gradePage("http://a.com/", 200, modern)).toMatchObject({ reason: "No HTTPS", score: 1 });
    expect(gradePage("https://a.com/", 200, "<html><head></head></html>")).toMatchObject({ reason: "Not mobile-friendly" });
    expect(gradePage("https://a.com/", 500, modern)).toMatchObject({ reason: "Site shows an error" });
    expect(gradePage("https://a.com/", 200, "<META NAME=viewport CONTENT='x'>")).toMatchObject({ kind: "ok" });
  });
});

describe("line types", () => {
  it("maps Twilio's types", () => {
    expect(mapLineType("mobile")).toBe("mobile");
    expect(mapLineType("landline")).toBe("landline");
    expect(mapLineType("nonFixedVoip")).toBe("voip");
    expect(mapLineType("fixedVoip")).toBe("voip");
    expect(mapLineType("tollFree")).toBe("tollfree");
    expect(mapLineType("pager")).toBe("unknown");
    expect(mapLineType(null)).toBe("unknown");
  });
});

describe("sms links", () => {
  const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)";
  const android = "Mozilla/5.0 (Linux; Android 15; Pixel 9)";
  it("uses & on Apple and ? on Android", () => {
    expect(smsHref("+13365550123", "Hi there", iphone)).toBe("sms:+13365550123&body=Hi%20there");
    expect(smsHref("+13365550123", "Hi there", android)).toBe("sms:+13365550123?body=Hi%20there");
  });
  it("encodes characters that would break the link", () => {
    expect(smsHref("+1", "A&B? #1", android)).toBe("sms:+1?body=A%26B%3F%20%231");
  });
});

describe("openers", () => {
  const base = { sender: "Cobey", business: "Smith Roofing", niche: "roofers", city: "Greensboro, NC", issue: null };
  it("picks the pitch by site kind and always offers an opt-out", () => {
    const none = opener({ ...base, siteKind: "none" });
    expect(none).toContain("doesn't have a website");
    expect(none).toContain("roofers in Greensboro ");
    expect(none).toMatch(/Reply STOP/);
    expect(opener({ ...base, siteKind: "social" })).toContain("social page");
    const out = opener({ ...base, siteKind: "outdated", issue: "is hard to use on a phone" });
    expect(out).toContain("Smith Roofing's website and it is hard to use on a phone");
    for (const k of ["none", "social", "outdated", "ok"] as const) {
      expect(opener({ ...base, siteKind: k })).toMatch(/Reply STOP and I won't text again\.$/);
    }
  });
  it("works without a sender name", () => {
    expect(opener({ ...base, sender: "", siteKind: "ok" })).toMatch(/^Hi, this is 336 Sites/);
  });
});

describe("login cookie", () => {
  const secret = "test-secret-at-least-16";
  it("accepts its own cookie and rejects tampering or expiry", async () => {
    const now = 1_700_000_000_000;
    const value = await createSession(secret, now);
    expect(await verifySession(value, secret, now + 1000)).toBe(true);
    expect(await verifySession(value, "another-secret-of-16+", now)).toBe(false);
    const [exp, sig] = value.split(".");
    expect(await verifySession(`${Number(exp) + 1}.${sig}`, secret, now)).toBe(false);
    expect(await verifySession(value, secret, now + 31 * 24 * 3600 * 1000)).toBe(false);
    expect(await verifySession(undefined, secret, now)).toBe(false);
  });
});

describe("helpers", () => {
  it("mapLimit keeps order and caps concurrency", async () => {
    let live = 0;
    let peak = 0;
    const out = await mapLimit([5, 1, 4, 2, 3], 2, async (n) => {
      live++;
      peak = Math.max(peak, live);
      await new Promise((r) => setTimeout(r, n));
      live--;
      return n * 10;
    });
    expect(out).toEqual([50, 10, 40, 20, 30]);
    expect(peak).toBe(2);
  });
  it("demo data is stable and uses fictional numbers", () => {
    const a = demoPlaces("roofers", "Greensboro, NC");
    expect(a).toEqual(demoPlaces("roofers", "Greensboro, NC"));
    for (const p of a) if (p.phoneE164) expect(p.phoneE164).toMatch(/^\+13365550[1]\d\d$/);
  });
});
