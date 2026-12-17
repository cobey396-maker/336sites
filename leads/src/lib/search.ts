import "server-only";
import { db } from "./db";
import { mapLimit } from "./pool";
import type { Providers } from "./providers";
import type { Lookup } from "./types";

/** Checks line types for numbers not already cached. Failures stay unchecked so they can be retried. */
export async function runLookups(
  phones: string[],
  lookup: Providers["lookup"],
): Promise<{ checked: number; failed: number }> {
  const sql = db();
  const unique = [...new Set(phones)];
  if (!lookup || unique.length === 0) return { checked: 0, failed: 0 };
  const cached = new Set(
    (await sql<{ phone_e164: string }[]>`select phone_e164 from phone_lookups where phone_e164 in ${sql(unique)}`).map(
      (r) => r.phone_e164,
    ),
  );
  const todo = unique.filter((p) => !cached.has(p));
  const results = await mapLimit(todo, 5, async (phone): Promise<[string, Lookup] | null> => {
    try {
      return [phone, await lookup(phone)];
    } catch (err) {
      console.error(`Line type lookup failed for ${phone}:`, err);
      return null;
    }
  });
  const ok = results.filter((r): r is [string, Lookup] => r !== null);
  if (ok.length) {
    const rows = ok.map(([phone_e164, l]) => ({
      phone_e164,
      line_type: l.lineType,
      raw_type: l.rawType,
      carrier: l.carrier,
    }));
    await sql`insert into phone_lookups ${sql(rows)} on conflict (phone_e164) do nothing`;
  }
  return { checked: ok.length, failed: todo.length - ok.length };
}

/** Finds businesses, scores new ones, checks their numbers, and records the search. */
export async function runSearch(niche: string, city: string, p: Providers): Promise<number> {
  const sql = db();
  const found = await p.findPlaces(niche, city);
  // Google can return the same place twice across pages.
  const places = [...new Map(found.map((f) => [f.placeId, f])).values()];

  const blockedPhones = new Set(
    (await sql<{ phone_e164: string }[]>`select phone_e164 from do_not_contact`).map((r) => r.phone_e164),
  );
  const allowed = places.filter((pl) => !pl.phoneE164 || !blockedPhones.has(pl.phoneE164));

  const existing = new Map<string, number>();
  if (allowed.length) {
    const rows = await sql<{ id: number; place_id: string }[]>`
      select id, place_id from leads where place_id in ${sql(allowed.map((a) => a.placeId))}`;
    for (const r of rows) existing.set(r.place_id, r.id);
  }

  const fresh = allowed.filter((a) => !existing.has(a.placeId));
  const checks = await mapLimit(fresh, 8, (pl) => p.checkSite(pl.website));
  if (fresh.length) {
    const rows = fresh.map((pl, i) => ({
      place_id: pl.placeId,
      name: pl.name,
      phone_e164: pl.phoneE164,
      phone_display: pl.phoneDisplay,
      address: pl.address,
      website: pl.website,
      maps_url: pl.mapsUrl,
      niche,
      city,
      site_kind: checks[i].kind,
      score: checks[i].score,
      score_reason: checks[i].reason,
      site_issue: checks[i].issue,
    }));
    const inserted = await sql<{ id: number; place_id: string }[]>`
      insert into leads ${sql(rows)}
      on conflict (place_id) do update set name = excluded.name
      returning id, place_id`;
    for (const r of inserted) existing.set(r.place_id, r.id);
  }

  await runLookups(
    allowed.map((a) => a.phoneE164).filter((x): x is string => !!x),
    p.lookup,
  );

  const [search] = await sql<{ id: number }[]>`
    insert into searches (niche, city, found_count, new_count, blocked_count, demo)
    values (${niche}, ${city}, ${places.length}, ${fresh.length}, ${places.length - allowed.length}, ${p.demo})
    returning id`;
  const links = allowed.map((a) => ({ search_id: search.id, lead_id: existing.get(a.placeId)! }));
  if (links.length) await sql`insert into search_results ${sql(links)} on conflict do nothing`;
  return search.id;
}
