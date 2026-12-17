import Link from "next/link";
import { Shell } from "@/components/Shell";
import { SearchForm } from "@/components/SearchForm";
import { LeadCard } from "@/components/LeadCard";
import { dashboardStats, followUps, recentSearches } from "@/lib/queries";
import { env } from "@/lib/env";
import { fmtDay } from "@/lib/format";
import { clearDemoAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [stats, due, searches] = await Promise.all([dashboardStats(), followUps(), recentSearches()]);
  const demo = !env.placesKey();
  const noTwilio = !demo && !env.twilio();
  const tiles = [
    { label: "Texted today", value: stats.sent_today },
    { label: "Texted this week", value: stats.sent_week },
    { label: "Reply rate", value: stats.replyRate === null ? "–" : `${stats.replyRate}%` },
    { label: "Interested", value: stats.interested },
  ];
  return (
    <Shell active="search">
      <h1 className="text-2xl">Find leads</h1>
      <p className="mt-1 mb-4 text-sm text-subtle">
        Type a kind of business and a city. Leads with no website come first, and each number is marked mobile or landline.
      </p>

      {demo && (
        <p className="mb-4 rounded-xl bg-amber-bg px-4 py-3 text-sm text-amber">
          <strong>Demo mode.</strong> No Google Places key is set, so searches return made-up businesses with 555
          numbers. Add <code>GOOGLE_PLACES_API_KEY</code> and the Twilio keys to use real data.
        </p>
      )}
      {noTwilio && (
        <p className="mb-4 rounded-xl bg-amber-bg px-4 py-3 text-sm text-amber">
          <strong>Line types are off.</strong> Add <code>TWILIO_ACCOUNT_SID</code> and <code>TWILIO_AUTH_TOKEN</code> to
          see which numbers are mobile. Until then every number shows as “Not checked”.
        </p>
      )}

      <SearchForm />

      <section aria-label="Your numbers" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="card px-4 py-3">
            <p className="text-2xl font-bold text-ink tabular-nums">{t.value}</p>
            <p className="text-sm text-subtle">{t.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-8">
        <h2 className="text-lg">Follow up</h2>
        <p className="mb-3 text-sm text-subtle">Texted 3+ days ago and still no reply logged.</p>
        {due.length === 0 ? (
          <p className="card px-4 py-5 text-sm text-subtle">Nothing due. Nice.</p>
        ) : (
          <div className="space-y-3">
            {due.map((l) => <LeadCard key={l.id} lead={l} sender={env.senderName()} />)}
          </div>
        )}
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg">Recent searches</h2>
        {searches.length === 0 ? (
          <p className="card px-4 py-5 text-sm text-subtle">No searches yet. Try “roofers” in “Greensboro, NC”.</p>
        ) : (
          <ul className="card divide-y">
            {searches.map((s) => (
              <li key={s.id}>
                <Link href={`/searches/${s.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-teal-50">
                  <span className="mr-auto font-semibold text-ink">
                    {s.niche} <span className="font-normal text-subtle">in</span> {s.city}
                  </span>
                  {s.demo && <span className="chip bg-amber-bg text-amber">Demo</span>}
                  <span className="text-sm text-subtle tabular-nums">
                    {s.found_count} found · {s.new_count} new · {fmtDay(s.created_at)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {stats.demo_leads > 0 && (
        <form action={clearDemoAction} className="mt-6">
          <button className="btn-ghost text-sm text-subtle">Delete {stats.demo_leads} demo leads</button>
        </form>
      )}
    </Shell>
  );
}
