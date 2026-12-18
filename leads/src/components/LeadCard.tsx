import Link from "next/link";
import { LineBadge, ScoreBadge, canText } from "./Badges";
import { StatusSelect } from "./StatusSelect";
import { TextButton } from "./TextButton";
import { fmtDay, siteHost } from "@/lib/format";
import { opener } from "@/lib/templates";
import type { Lead } from "@/lib/types";

export function LeadCard({ lead, sender }: { lead: Lead; sender: string }) {
  const textable = !!lead.phone_e164 && canText(lead.line_type);
  const lastTexted = lead.phone_last_contacted_at;
  const draft = opener({
    sender,
    business: lead.name,
    niche: lead.niche,
    city: lead.city,
    siteKind: lead.site_kind,
    issue: lead.site_issue,
  });
  return (
    <article className="card p-4">
      <div className="flex flex-wrap items-start gap-x-3 gap-y-1">
        <h3 className="mr-auto text-base">
          <Link href={`/leads/${lead.id}`} className="hover:underline">{lead.name}</Link>
        </h3>
        <div className="flex flex-wrap gap-1.5">
          <ScoreBadge score={lead.score} reason={lead.score_reason} />
          <LineBadge lineType={lead.line_type} hasPhone={!!lead.phone_e164} />
        </div>
      </div>
      <p className="mt-1 text-sm text-subtle">
        {lead.phone_display ?? "No phone listed"}
        {lead.address && <> · {lead.address}</>}
      </p>
      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        {lead.website && (
          <a href={lead.website} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
            {siteHost(lead.website)}
          </a>
        )}
        {lead.maps_url && (
          <a href={lead.maps_url} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
            Google listing
          </a>
        )}
        {lastTexted && <span className="chip bg-teal-50 text-teal-800">Texted {fmtDay(lastTexted)}</span>}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {lead.phone_e164 && textable && lead.status !== "do_not_contact" && (
          <TextButton
            leadId={lead.id}
            name={lead.name}
            phone={lead.phone_e164}
            phoneDisplay={lead.phone_display ?? lead.phone_e164}
            draft={draft}
            lastContactedAt={lastTexted}
            primary={!lastTexted}
          />
        )}
        {lead.phone_e164 && (
          <a href={`tel:${lead.phone_e164}`} className="btn">Call</a>
        )}
        <div className="ml-auto">
          <StatusSelect key={lead.status} leadId={lead.id} status={lead.status} />
        </div>
      </div>
    </article>
  );
}
