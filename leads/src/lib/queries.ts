import "server-only";
import { db } from "./db";
import type { Lead, LeadStatus, LineType } from "./types";

const sql = () => db();

/** Every lead query selects the same shape, joined to its cached line type. */
const leadColumns = () => sql()`
  l.id, l.name, l.phone_e164, l.phone_display, l.address, l.website, l.maps_url,
  l.niche, l.city, l.site_kind, l.score, l.score_reason, l.site_issue, l.status, l.notes,
  l.last_contacted_at, pl.line_type, pl.carrier,
  (select max(l2.last_contacted_at) from leads l2 where l2.phone_e164 = l.phone_e164) as phone_last_contacted_at
`;

export type LineFilter = "mobile" | "textable" | "all";

export type SearchRow = {
  id: number;
  niche: string;
  city: string;
  found_count: number;
  new_count: number;
  blocked_count: number;
  demo: boolean;
  created_at: Date;
};

export async function getSearch(id: number): Promise<SearchRow | null> {
  const [row] = await sql()<SearchRow[]>`select * from searches where id = ${id}`;
  return row ?? null;
}

export async function recentSearches(limit = 8): Promise<SearchRow[]> {
  return sql()<SearchRow[]>`select * from searches order by created_at desc limit ${limit}`;
}

export async function searchLeads(searchId: number, filter: LineFilter): Promise<Lead[]> {
  const s = sql();
  const where =
    filter === "mobile"
      ? s`and pl.line_type = 'mobile'`
      : filter === "textable"
        ? s`and pl.line_type in ('mobile', 'voip')`
        : s``;
  return s<Lead[]>`
    select ${leadColumns()}
    from search_results sr
    join leads l on l.id = sr.lead_id
    left join phone_lookups pl on pl.phone_e164 = l.phone_e164
    where sr.search_id = ${searchId} and l.status <> 'do_not_contact' ${where}
    order by l.score desc, (pl.line_type = 'mobile') desc nulls last, l.name`;
}

/** How many leads in a search fall under each line type, for the filter tabs. */
export async function searchLineCounts(searchId: number) {
  const rows = await sql()<{ line_type: LineType | null; has_phone: boolean; n: number }[]>`
    select pl.line_type, l.phone_e164 is not null as has_phone, count(*)::int as n
    from search_results sr
    join leads l on l.id = sr.lead_id
    left join phone_lookups pl on pl.phone_e164 = l.phone_e164
    where sr.search_id = ${searchId} and l.status <> 'do_not_contact'
    group by 1, 2`;
  const count = (f: (r: (typeof rows)[number]) => boolean) => rows.filter(f).reduce((a, r) => a + r.n, 0);
  return {
    all: count(() => true),
    mobile: count((r) => r.line_type === "mobile"),
    textable: count((r) => r.line_type === "mobile" || r.line_type === "voip"),
    unchecked: count((r) => r.has_phone && r.line_type === null),
  };
}

export async function uncheckedPhones(searchId: number): Promise<string[]> {
  const rows = await sql()<{ phone_e164: string }[]>`
    select distinct l.phone_e164
    from search_results sr
    join leads l on l.id = sr.lead_id
    left join phone_lookups pl on pl.phone_e164 = l.phone_e164
    where sr.search_id = ${searchId} and l.phone_e164 is not null and pl.phone_e164 is null`;
  return rows.map((r) => r.phone_e164);
}

export async function leadsByStatus(status: LeadStatus): Promise<Lead[]> {
  const order =
    status === "new" ? sql()`l.score desc, l.created_at desc` : sql()`l.status_changed_at desc`;
  return sql()<Lead[]>`
    select ${leadColumns()}
    from leads l left join phone_lookups pl on pl.phone_e164 = l.phone_e164
    where l.status = ${status}
    order by ${order}
    limit 200`;
}

export async function statusCounts(): Promise<Record<LeadStatus, number>> {
  const rows = await sql()<{ status: LeadStatus; n: number }[]>`
    select status, count(*)::int as n from leads group by status`;
  const out = { new: 0, sent: 0, replied: 0, interested: 0, not_interested: 0, do_not_contact: 0 };
  for (const r of rows) out[r.status] = r.n;
  return out;
}

export async function getLead(id: number): Promise<Lead | null> {
  const [row] = await sql()<Lead[]>`
    select ${leadColumns()}
    from leads l left join phone_lookups pl on pl.phone_e164 = l.phone_e164
    where l.id = ${id}`;
  return row ?? null;
}

export type MessageRow = { id: number; body: string; sent_at: Date };

export async function getMessages(leadId: number): Promise<MessageRow[]> {
  return sql()<MessageRow[]>`
    select id, body, sent_at from messages where lead_id = ${leadId} order by sent_at desc`;
}

/** Texted 3+ days ago and still sitting at "Texted": time for a follow-up. */
export async function followUps(limit = 20): Promise<Lead[]> {
  return sql()<Lead[]>`
    select ${leadColumns()}
    from leads l left join phone_lookups pl on pl.phone_e164 = l.phone_e164
    where l.status = 'sent' and l.last_contacted_at < now() - interval '3 days'
    order by l.last_contacted_at asc
    limit ${limit}`;
}

export async function dashboardStats() {
  const [row] = await sql()<
    { sent_today: number; sent_week: number; texted: number; replied: number; interested: number; demo_leads: number }[]
  >`
    select
      (select count(*)::int from messages
        where sent_at >= date_trunc('day', now() at time zone 'America/New_York') at time zone 'America/New_York') as sent_today,
      (select count(*)::int from messages where sent_at >= now() - interval '7 days') as sent_week,
      (select count(*)::int from leads where last_contacted_at is not null) as texted,
      (select count(*)::int from leads where last_contacted_at is not null
         and status in ('replied', 'interested', 'not_interested', 'do_not_contact')) as replied,
      (select count(*)::int from leads where status = 'interested') as interested,
      (select count(*)::int from leads where place_id like 'demo:%') as demo_leads`;
  return { ...row, replyRate: row.texted ? Math.round((row.replied / row.texted) * 100) : null };
}
