import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { LeadCard } from "@/components/LeadCard";
import { getLead, getMessages } from "@/lib/queries";
import { env } from "@/lib/env";
import { fmtDateTime } from "@/lib/format";
import { saveNotesAction } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [lead, messages] = await Promise.all([getLead(id), getMessages(id)]);
  if (!lead) notFound();
  return (
    <Shell active="leads">
      <p className="text-sm"><Link href="/leads" className="text-teal-700 underline">All leads</Link></p>
      <h1 className="mt-2 mb-4 text-2xl">{lead.name}</h1>
      <LeadCard lead={lead} sender={env.senderName()} />

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
        <div><dt className="text-subtle">Found in</dt><dd className="font-semibold text-ink">{lead.niche}, {lead.city}</dd></div>
        <div><dt className="text-subtle">Website</dt><dd className="font-semibold text-ink">{lead.score_reason}</dd></div>
        <div><dt className="text-subtle">Carrier</dt><dd className="font-semibold text-ink">{lead.carrier ?? "–"}</dd></div>
        <div><dt className="text-subtle">Lead score</dt><dd className="font-semibold text-ink">{lead.score} of 3</dd></div>
      </dl>

      <section className="mt-6">
        <h2 className="mb-2 text-lg">Notes</h2>
        <form action={saveNotesAction.bind(null, id)} className="space-y-2">
          <textarea
            name="notes"
            defaultValue={lead.notes}
            rows={4}
            placeholder="Owner’s name, what they said, when to call back…"
            className="field"
          />
          <button className="btn">Save notes</button>
        </form>
      </section>

      <section className="mt-6">
        <h2 className="mb-2 text-lg">Texts sent</h2>
        {messages.length === 0 ? (
          <p className="card px-4 py-5 text-sm text-subtle">No texts logged yet.</p>
        ) : (
          <ol className="space-y-3">
            {messages.map((m) => (
              <li key={m.id} className="card p-4">
                <p className="text-xs font-semibold text-subtle">{fmtDateTime(m.sent_at)}</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-ink">{m.body}</p>
              </li>
            ))}
          </ol>
        )}
      </section>
    </Shell>
  );
}
