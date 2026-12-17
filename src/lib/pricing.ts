/**
 * Single source of truth for every price, package and offer on the site.
 *
 * Nothing else in the repo hardcodes a price. If a number changes, it changes
 * here and the pricing page, home teaser, FAQ and JSON-LD all follow.
 */

export type Money = number;

/** Formats a whole-dollar amount as it should appear on the page. */
export const usd = (amount: Money) => `$${amount.toLocaleString("en-US")}`;

/* -------------------------------------------------------------------------
   1. Repair — the headline offer
   ------------------------------------------------------------------------- */

export const repair = {
  slug: "lead-leak-repair",
  name: "48-Hour Lead Leak Repair",
  listPrice: 599 as Money,
  pilotPrice: 399 as Money,
  /** Edit as pilot shops are booked. At 0 the pilot price stops showing. */
  pilotSpotsRemaining: 3,
  pilotTotalSpots: 3,
  summary:
    "Your quote form is dropping leads. I fix it, filter the spam, and prove it works with a real test lead inside 48 hours.",
  includes: [
    "4-field quote form, built to be finished on a phone",
    "Cloudflare Turnstile spam filter",
    "Verified email delivery, so submissions reach your inbox",
    "Sticky mobile Call / Quote bar",
    "One live test lead sent from a real phone",
  ],
  /** What a pilot shop gives back in exchange for the pilot price. */
  pilotTerms: [
    "A Google review once the fix is live",
    "Permission to write the work up as a case study",
  ],
  payment: "Paid in full up front.",
  guarantee: {
    title: "Live Test Lead Guarantee",
    body:
      "Once we have verified admin access, we fix your form and prove it with a real test submission from a phone that reaches your phone and inbox within 48 hours. If we can't, you don't pay.",
    terms:
      "Scope is the form fix, spam filter and call bar. The clock starts after verified admin access.",
  },
} as const;

/* -------------------------------------------------------------------------
   2. Rebuilds
   ------------------------------------------------------------------------- */

export type RebuildTier = {
  slug: string;
  name: string;
  price: Money;
  bestFor: string;
  summary: string;
  features: string[];
  featured?: boolean;
};

export const rebuildTerms = {
  ownership: "You own the code, the domain, and the hosting account. No lock-in.",
  payment: "50% deposit to start, 50% before DNS cutover.",
} as const;

export const rebuildTiers: RebuildTier[] = [
  {
    slug: "starter",
    name: "Starter",
    price: 1200,
    bestFor: "One-van shops",
    summary: "Three pages that load fast and make the next step obvious.",
    features: [
      "3 pages",
      "Quote form with Turnstile spam filter",
      "Sticky mobile Call / Quote bar",
    ],
  },
  {
    slug: "standard",
    name: "Standard",
    price: 1600,
    bestFor: "Established crews",
    summary:
      "Home, three service pages and a quote page — the shape most trades need.",
    features: [
      "5 pages: Home, 3 service pages, Quote / Contact",
      "Everything in Starter",
      "Google review embed",
      "Privacy policy and terms pages",
    ],
    featured: true,
  },
  {
    slug: "pro",
    name: "Pro",
    price: 2000,
    bestFor: "Shops working several towns",
    summary: "Standard plus the city pages and schema that win local search.",
    features: [
      "Everything in Standard",
      "4 city pages",
      "FAQ schema markup",
      "One add-on included",
    ],
  },
];

/* -------------------------------------------------------------------------
   3. Care plans
   ------------------------------------------------------------------------- */

export type CarePlan = {
  slug: string;
  name: string;
  price: Money;
  summary: string;
  features: string[];
  featured?: boolean;
  /** Not purchasable yet — the card shows a waitlist CTA instead. */
  comingSoon?: boolean;
};

export const carePlans: CarePlan[] = [
  {
    slug: "watch",
    name: "Watch",
    price: 99,
    summary: "Someone is watching the thing that takes your calls.",
    features: ["Uptime alerts", "Monthly live form test", "1 small edit a month"],
  },
  {
    slug: "protect",
    name: "Protect",
    price: 199,
    summary: "Watch, plus real time each month to keep the site current.",
    features: [
      "Everything in Watch",
      "60 minutes of edits a month",
      "Email deliverability check",
    ],
    featured: true,
  },
  {
    slug: "growth",
    name: "Growth",
    price: 349,
    summary: "Watch and Protect, plus a monthly read on where leads came from.",
    features: ["Everything in Protect", "Monthly lead report", "Priority response"],
    comingSoon: true,
  },
];

/* -------------------------------------------------------------------------
   4. Add-ons
   ------------------------------------------------------------------------- */

export type AddOn = {
  slug: string;
  name: string;
  price: Money;
  cadence: string;
  summary: string;
  features: string[];
  /** Setup timing is agreed at kickoff, not promised on the page. */
  note: string;
};

export const addOns: AddOn[] = [
  {
    slug: "missed-call-text-back",
    name: "Missed-Call Text-Back",
    price: 349,
    cadence: "one-time, plus carrier fees",
    summary:
      "A missed call sends an instant text back, so the job does not go to whoever picks up next.",
    features: [
      "Automatic text on every missed call",
      "Message wording written with you",
      "Replies land where you already read them",
    ],
    note: "Carrier fees are billed to you directly. The setup timeline is confirmed at kickoff.",
  },
];

/* -------------------------------------------------------------------------
   5. Checkout links
   ------------------------------------------------------------------------- */

/**
 * Stripe Payment Link per offer, supplied by environment variable. These are
 * read in server components only, so nothing ships to the browser beyond the
 * resolved href. See .env.example.
 *
 * Any offer without a link falls back to the free-audit CTA below.
 */
export const checkoutLinks: Record<string, string | undefined> = {
  "repair-pilot": process.env.STRIPE_LINK_REPAIR_PILOT,
  "repair-list": process.env.STRIPE_LINK_REPAIR_LIST,
  "rebuild-starter": process.env.STRIPE_LINK_REBUILD_STARTER,
  "rebuild-standard": process.env.STRIPE_LINK_REBUILD_STANDARD,
  "rebuild-pro": process.env.STRIPE_LINK_REBUILD_PRO,
  "care-watch": process.env.STRIPE_LINK_CARE_WATCH,
  "care-protect": process.env.STRIPE_LINK_CARE_PROTECT,
  "addon-missed-call-text-back": process.env.STRIPE_LINK_ADDON_TEXT_BACK,
};

export const fallbackCta = {
  label: "Book your free audit",
  href: "/contact",
} as const;

export type Cta = { label: string; href: string; isCheckout: boolean };

/**
 * Resolves an offer's button. With a Payment Link configured the button buys;
 * without one it books an audit instead, so no button is ever a dead end.
 */
export function ctaFor(key: string, buyLabel: string): Cta {
  const href = checkoutLinks[key];
  return href
    ? { label: buyLabel, href, isCheckout: true }
    : { label: fallbackCta.label, href: fallbackCta.href, isCheckout: false };
}

/** True while pilot spots remain — the only scarcity claim on the site. */
export const pilotOpen = repair.pilotSpotsRemaining > 0;

/** The price a visitor actually pays for the repair today. */
export const repairPriceNow = pilotOpen ? repair.pilotPrice : repair.listPrice;
