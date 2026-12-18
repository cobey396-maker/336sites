export type SiteKind = "none" | "social" | "outdated" | "ok";
export type LineType = "mobile" | "landline" | "voip" | "tollfree" | "unknown";
export type LeadStatus = "new" | "sent" | "replied" | "interested" | "not_interested" | "do_not_contact";

export const STATUSES: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "sent", label: "Texted" },
  { value: "replied", label: "Replied" },
  { value: "interested", label: "Interested" },
  { value: "not_interested", label: "Not interested" },
  { value: "do_not_contact", label: "Do not contact" },
];

export const statusLabel = (s: LeadStatus) => STATUSES.find((x) => x.value === s)?.label ?? s;

export type SiteCheck = {
  kind: SiteKind;
  score: number;
  reason: string;
  /** Finishes "I took a look at X's website and it ___". Only for outdated. */
  issue: string | null;
};

/** One business as it comes back from a lead source. */
export type FoundPlace = {
  placeId: string;
  name: string;
  phoneE164: string | null;
  phoneDisplay: string | null;
  address: string | null;
  website: string | null;
  mapsUrl: string | null;
};

export type Lookup = { lineType: LineType; rawType: string | null; carrier: string | null };

/** A lead row as the UI sees it. */
export type Lead = {
  id: number;
  name: string;
  phone_e164: string | null;
  phone_display: string | null;
  address: string | null;
  website: string | null;
  maps_url: string | null;
  niche: string;
  city: string;
  site_kind: SiteKind;
  score: number;
  score_reason: string;
  site_issue: string | null;
  status: LeadStatus;
  notes: string;
  last_contacted_at: Date | null;
  line_type: LineType | null; // null = not checked yet
  carrier: string | null;
  /** Latest text to this number from any lead that shares it. */
  phone_last_contacted_at: Date | null;
};
