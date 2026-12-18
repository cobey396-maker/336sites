"use client";

import { useActionState } from "react";
import { searchAction } from "@/app/actions";

const NICHES = [
  "roofers", "landscapers", "pressure washing", "HVAC", "plumbers", "electricians", "painters",
  "auto detailing", "house cleaning", "barbershops", "hair salons", "tree service", "handyman", "food trucks",
];
const CITIES = [
  "Greensboro, NC", "Winston-Salem, NC", "High Point, NC", "Burlington, NC", "Kernersville, NC",
  "Jamestown, NC", "Asheboro, NC", "Reidsville, NC", "Lexington, NC", "Thomasville, NC", "Clemmons, NC",
];

export function SearchForm() {
  const [state, action, pending] = useActionState(searchAction, undefined);
  return (
    <form action={action} className="card space-y-3 p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="block">
          <span className="label">Type of business</span>
          <input name="niche" list="niches" required maxLength={60} placeholder="roofers" className="field mt-1" />
        </label>
        <label className="block">
          <span className="label">City</span>
          <input name="city" list="cities" required maxLength={60} placeholder="Greensboro, NC" className="field mt-1" />
        </label>
        <button className="btn-primary" disabled={pending}>{pending ? "Searching…" : "Find leads"}</button>
      </div>
      <datalist id="niches">{NICHES.map((n) => <option key={n} value={n} />)}</datalist>
      <datalist id="cities">{CITIES.map((c) => <option key={c} value={c} />)}</datalist>
      {pending && (
        <p role="status" className="text-sm text-subtle">
          Pulling businesses, checking their websites and phone lines. This takes about 20 seconds.
        </p>
      )}
      {state?.error && <p role="alert" className="text-sm font-medium text-berry">{state.error}</p>}
    </form>
  );
}
