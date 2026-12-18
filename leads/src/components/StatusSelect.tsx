"use client";

import { useState, useTransition } from "react";
import { setStatusAction } from "@/app/actions";
import { STATUSES, type LeadStatus } from "@/lib/types";

export function StatusSelect({ leadId, status }: { leadId: number; status: LeadStatus }) {
  const [value, setValue] = useState(status);
  const [pending, start] = useTransition();
  return (
    <label className="inline-flex items-center gap-2">
      <span className="sr-only">Status</span>
      <select
        value={value}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value as LeadStatus;
          if (next === "do_not_contact" && !confirm("Block this number from all future searches and texts?")) return;
          setValue(next);
          start(() => setStatusAction(leadId, next));
        }}
        className="field min-w-36 py-2 pr-8 text-sm font-semibold"
      >
        {STATUSES.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
    </label>
  );
}
