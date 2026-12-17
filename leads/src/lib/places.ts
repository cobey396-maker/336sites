import { toE164, formatUS } from "./phone";
import type { FoundPlace } from "./types";

type PlacesResponse = {
  places?: {
    id: string;
    displayName?: { text?: string };
    formattedAddress?: string;
    nationalPhoneNumber?: string;
    internationalPhoneNumber?: string;
    websiteUri?: string;
    googleMapsUri?: string;
    businessStatus?: string;
  }[];
  nextPageToken?: string;
};

// Ask only for what the app uses; Google bills by the fields requested.
const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.nationalPhoneNumber",
  "places.internationalPhoneNumber",
  "places.websiteUri",
  "places.googleMapsUri",
  "places.businessStatus",
  "nextPageToken",
].join(",");

/** Google Places API (New) Text Search. Up to 60 results (3 pages of 20). */
export async function searchPlaces(query: string, apiKey: string): Promise<FoundPlace[]> {
  const out: FoundPlace[] = [];
  let pageToken: string | undefined;
  for (let page = 0; page < 3; page++) {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": apiKey,
        "x-goog-fieldmask": FIELD_MASK,
      },
      body: JSON.stringify({ textQuery: query, pageSize: 20, regionCode: "US", ...(pageToken && { pageToken }) }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      const detail = await res.text();
      throw new Error(`Google Places returned ${res.status}. ${detail.slice(0, 300)}`);
    }
    const data = (await res.json()) as PlacesResponse;
    for (const p of data.places ?? []) {
      if (p.businessStatus && p.businessStatus !== "OPERATIONAL") continue;
      const e164 = toE164(p.internationalPhoneNumber, p.nationalPhoneNumber);
      out.push({
        placeId: p.id,
        name: p.displayName?.text ?? "Unnamed business",
        phoneE164: e164,
        phoneDisplay: p.nationalPhoneNumber ?? (e164 ? formatUS(e164) : null),
        address: p.formattedAddress ?? null,
        website: p.websiteUri ?? null,
        mapsUrl: p.googleMapsUri ?? null,
      });
    }
    pageToken = data.nextPageToken;
    if (!pageToken) break;
  }
  return out;
}
