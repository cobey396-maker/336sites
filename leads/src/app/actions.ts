"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { getProviders } from "@/lib/providers";
import { runLookups, runSearch } from "@/lib/search";
import { uncheckedPhones } from "@/lib/queries";
import { SESSION_COOKIE } from "@/lib/session";
import { STATUSES, type LeadStatus } from "@/lib/types";

export type FormState = { error?: string } | undefined;

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().replace(/\s+/g, " ").slice(0, max);

export async function searchAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireSession();
  const niche = clean(form.get("niche"), 60);
  const city = clean(form.get("city"), 60);
  if (!niche || !city) return { error: "Enter both a type of business and a city." };
  let id: number;
  try {
    id = await runSearch(niche, city, getProviders());
  } catch (err) {
    console.error(err);
    return { error: err instanceof Error ? err.message : "The search failed. Try again." };
  }
  revalidatePath("/");
  redirect(`/searches/${id}`);
}

/** Saves a text you are about to send (or just sent) and marks the lead Texted. */
export async function logTextAction(leadId: number, body: string): Promise<{ error?: string }> {
  await requireSession();
  const text = body.trim().slice(0, 1600);
  if (!text) return { error: "The message is empty." };
  const sql = db();
  const [lead] = await sql<{ status: LeadStatus; phone_e164: string | null }[]>`
    select status, phone_e164 from leads where id = ${leadId}`;
  if (!lead) return { error: "Lead not found." };
  if (lead.status === "do_not_contact") return { error: "This lead is on your do-not-contact list." };
  if (lead.phone_e164) {
    const [blocked] = await sql`select 1 from do_not_contact where phone_e164 = ${lead.phone_e164}`;
    if (blocked) return { error: "This number is on your do-not-contact list." };
  }
  await sql.begin(async (tx) => {
    await tx`insert into messages (lead_id, body) values (${leadId}, ${text})`;
    // A follow-up to someone who already replied keeps their status.
    await tx`
      update leads set
        last_contacted_at = now(),
        status_changed_at = case when status = 'new' then now() else status_changed_at end,
        status = case when status = 'new' then 'sent' else status end
      where id = ${leadId}`;
  });
  revalidatePath("/", "layout");
  return {};
}

export async function setStatusAction(leadId: number, status: LeadStatus): Promise<void> {
  await requireSession();
  if (!STATUSES.some((s) => s.value === status)) throw new Error("Unknown status.");
  const sql = db();
  await sql.begin(async (tx) => {
    const [lead] = await tx<{ phone_e164: string | null }[]>`
      update leads set status = ${status}, status_changed_at = now() where id = ${leadId} returning phone_e164`;
    if (!lead?.phone_e164) return;
    if (status === "do_not_contact") {
      await tx`insert into do_not_contact (phone_e164) values (${lead.phone_e164}) on conflict do nothing`;
      // Every lead sharing the number is blocked too.
      await tx`update leads set status = 'do_not_contact', status_changed_at = now()
               where phone_e164 = ${lead.phone_e164} and status <> 'do_not_contact'`;
    } else {
      await tx`delete from do_not_contact where phone_e164 = ${lead.phone_e164}`;
    }
  });
  revalidatePath("/", "layout");
}

export async function saveNotesAction(leadId: number, form: FormData): Promise<void> {
  await requireSession();
  const notes = String(form.get("notes") ?? "").slice(0, 5000);
  await db()`update leads set notes = ${notes} where id = ${leadId}`;
  revalidatePath(`/leads/${leadId}`);
}

export async function retryLookupsAction(searchId: number): Promise<void> {
  await requireSession();
  await runLookups(await uncheckedPhones(searchId), getProviders().lookup);
  revalidatePath(`/searches/${searchId}`);
}

export async function clearDemoAction(): Promise<void> {
  await requireSession();
  const sql = db();
  await sql.begin(async (tx) => {
    await tx`delete from leads where place_id like 'demo:%'`;
    await tx`delete from searches where demo`;
    await tx`delete from phone_lookups where raw_type like 'demo-%'`;
  });
  revalidatePath("/", "layout");
}

export async function logoutAction(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
