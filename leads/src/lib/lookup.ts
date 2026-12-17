import type { LineType, Lookup } from "./types";

/** Maps Twilio's line_type_intelligence.type onto the five badges the app shows. */
export function mapLineType(raw: string | null | undefined): LineType {
  switch (raw) {
    case "mobile":
      return "mobile";
    case "landline":
      return "landline";
    case "fixedVoip":
    case "nonFixedVoip":
      return "voip";
    case "tollFree":
      return "tollfree";
    default:
      return "unknown";
  }
}

/** Twilio Lookup v2 line type check. Throws on network/auth errors so the number stays unchecked. */
export async function twilioLookup(e164: string, sid: string, token: string): Promise<Lookup> {
  const res = await fetch(
    `https://lookups.twilio.com/v2/PhoneNumbers/${encodeURIComponent(e164)}?Fields=line_type_intelligence`,
    {
      headers: { authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}` },
      signal: AbortSignal.timeout(10_000),
    },
  );
  if (res.status === 404) return { lineType: "unknown", rawType: "invalid", carrier: null };
  if (!res.ok) throw new Error(`Twilio Lookup ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = (await res.json()) as {
    line_type_intelligence?: { type?: string | null; carrier_name?: string | null } | null;
  };
  const lti = data.line_type_intelligence;
  return { lineType: mapLineType(lti?.type), rawType: lti?.type ?? null, carrier: lti?.carrier_name ?? null };
}
