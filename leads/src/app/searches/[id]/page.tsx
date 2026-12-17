import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { LeadCard } from "@/components/LeadCard";
import { getSearch, searchLeads, searchLineCounts, type LineFilter } from "@/lib/queries";
import { env } from "@/lib/env";
import { getProviders } from "@/lib/providers";
import { retryLookupsAction } from "@/app/actions";

export const dynamic = "force-dynamic";

const FILTERS: { value: LineFilter; label: string }[] = [
  { value: "mobile", label: "Mobile" },
  { value: "textable", label: "Mobile + VoIP" },
  { value: "all", label: "All" },
];

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ show?: string }>;
}) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const search = await getSearch(id);
  if (!search) notFound();

  const counts = await searchLineCounts(id);
  const { show } = await searchParams;
  // With nothing checked yet, a mobile-only list would be empty, so show everything.
  const fallback: LineFilter = counts.mobile === 0 && counts.unchecked > 0 ? "all" : "mobile";
  const filter = FILTERS.some((f) => f.value === show) ? (show as LineFilter) : fallback;
  const leads = await searchLeads(id, filter);
  const canRetry = counts.unchecked > 0 && getProviders().lookup !== null;

  return (
    <Shell active="search">
      <p className="text-sm"><Link href="/" className="text-teal-700 underline">New search</Link></p>
      <h1 className="mt-2 text-2xl">
        {search.niche} <span className="font-medium text-subtle">in</span> {search.city}
      </h1>
      <p className="mt-1 text-sm text-subtle">
        {search.found_count} found · {search.new_count} new
        {search.blocked_count > 0 && <> · {search.blocked_count} hidden (do not contact)</>}
        {search.demo && <> · <span className="font-semibold text-amber">demo data</span></>}
      </p>

      <nav aria-label="Filter by phone line" className="mt-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f.value}
            href={`/searches/${id}?show=${f.value}`}
            aria-current={filter === f.value ? "page" : undefined}
            className={filter === f.value ? "btn-primary" : "btn"}
          >
            {f.label} <span className="tabular-nums opacity-80">{counts[f.value]}</span>
          </Link>
        ))}
      </nav>

      {counts.unchecked > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-amber-bg px-4 py-3 text-sm text-amber">
          <p className="mr-auto">
            {counts.unchecked} number{counts.unchecked === 1 ? "" : "s"} not checked yet
            {canRetry ? "." : ". Add your Twilio keys to check line types."}
          </p>
          {canRetry && (
            <form action={retryLookupsAction.bind(null, id)}>
              <button className="btn">Check them now</button>
            </form>
          )}
        </div>
      )}

      <div className="mt-4 space-y-3">
        {leads.length === 0 ? (
          <p className="card px-4 py-5 text-sm text-subtle">
            No leads match this filter. <Link href={`/searches/${id}?show=all`} className="text-teal-700 underline">Show all</Link>
          </p>
        ) : (
          leads.map((l) => <LeadCard key={l.id} lead={l} sender={env.senderName()} />)
        )}
      </div>
    </Shell>
  );
}
