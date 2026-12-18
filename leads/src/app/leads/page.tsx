import Link from "next/link";
import { Shell } from "@/components/Shell";
import { LeadCard } from "@/components/LeadCard";
import { leadsByStatus, statusCounts } from "@/lib/queries";
import { env } from "@/lib/env";
import { STATUSES, type LeadStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status: raw } = await searchParams;
  const status: LeadStatus = STATUSES.some((s) => s.value === raw) ? (raw as LeadStatus) : "sent";
  const [leads, counts] = await Promise.all([leadsByStatus(status), statusCounts()]);
  return (
    <Shell active="leads">
      <h1 className="text-2xl">Leads</h1>
      <p className="mt-1 text-sm text-subtle">Change a lead’s status as replies come in.</p>
      <nav aria-label="Filter by status" className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {STATUSES.map((s) => (
          <Link
            key={s.value}
            href={`/leads?status=${s.value}`}
            aria-current={status === s.value ? "page" : undefined}
            className={`${status === s.value ? "btn-primary" : "btn"} shrink-0`}
          >
            {s.label} <span className="tabular-nums opacity-80">{counts[s.value]}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-4 space-y-3">
        {leads.length === 0 ? (
          <p className="card px-4 py-5 text-sm text-subtle">No leads here yet.</p>
        ) : (
          leads.map((l) => <LeadCard key={l.id} lead={l} sender={env.senderName()} />)
        )}
      </div>
      {leads.length === 200 && <p className="mt-3 text-sm text-subtle">Showing the 200 most recent.</p>}
    </Shell>
  );
}
