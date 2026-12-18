import "server-only";
import { env } from "./env";
import { searchPlaces } from "./places";
import { twilioLookup } from "./lookup";
import { checkSite } from "./siteCheck";
import { demoLookup, demoPlaces, demoSiteCheck } from "./demo";
import type { FoundPlace, Lookup, SiteCheck } from "./types";

export type Providers = {
  demo: boolean;
  findPlaces: (niche: string, city: string) => Promise<FoundPlace[]>;
  checkSite: (url: string | null) => Promise<SiteCheck>;
  /** null when Twilio isn't set up: numbers stay "Not checked" rather than guessed. */
  lookup: ((e164: string) => Promise<Lookup>) | null;
};

export function getProviders(): Providers {
  const key = env.placesKey();
  if (!key) {
    // Demo mode: everything is fake, including line types, so nothing real is mislabeled.
    return {
      demo: true,
      findPlaces: async (niche, city) => demoPlaces(niche, city),
      checkSite: async (url) => (url?.endsWith(".example") ? demoSiteCheck(url) : checkSite(url)),
      lookup: async (e164) => demoLookup(e164),
    };
  }
  const tw = env.twilio();
  return {
    demo: false,
    findPlaces: (niche, city) => searchPlaces(`${niche} in ${city}`, key),
    checkSite,
    lookup: tw ? (e164) => twilioLookup(e164, tw.sid, tw.token) : null,
  };
}
