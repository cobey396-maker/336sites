import type { SiteKind } from "./types";

type Vars = {
  sender: string;
  business: string;
  niche: string;
  city: string;
  siteKind: SiteKind;
  issue: string | null;
};

const shortCity = (city: string) => city.split(",")[0].trim() || city;

/**
 * The opener for a lead, picked by why they need a site. Edit freely; every
 * message ends with an opt-out line, which you should keep.
 */
export function opener(v: Vars): string {
  const hi = v.sender ? `Hi, this is ${v.sender} with 336 Sites in Greensboro.` : "Hi, this is 336 Sites in Greensboro.";
  const city = shortCity(v.city);
  const stop = "Reply STOP and I won't text again.";
  switch (v.siteKind) {
    case "none":
      return `${hi} I noticed ${v.business} doesn't have a website on Google, so people searching for ${v.niche} in ${city} end up calling someone else. I'd be glad to make you a free mockup, no strings. Want to see it? ${stop}`;
    case "social":
      return `${hi} I saw ${v.business} mainly runs off a social page. A simple site you own helps you show up on Google and takes quote requests 24/7. I'd be glad to make you a free mockup. Want to see it? ${stop}`;
    case "outdated":
      return `${hi} I checked out ${v.business}'s website and it ${v.issue ?? "could use some work"}. That costs you calls from Google. I fix that for local businesses fast and at a flat price. Want me to send a few ideas? ${stop}`;
    case "ok":
      return `${hi} I build websites for Triad businesses and had a couple of ideas to get ${v.business} more calls from Google. Mind if I send them over? ${stop}`;
  }
}
