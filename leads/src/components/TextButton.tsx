"use client";

import { useRef, useState, useTransition } from "react";
import { logTextAction } from "@/app/actions";
import { smsHref } from "@/lib/sms";
import { fmtDay } from "@/lib/format";

type Props = {
  leadId: number;
  name: string;
  phone: string;
  phoneDisplay: string;
  draft: string;
  lastContactedAt: Date | null;
  primary: boolean;
};

/**
 * Opens a preview of the opener. "Open Messages" is a real sms: link, so the
 * phone's own texting app opens; the text is logged in the same tap.
 */
export function TextButton({ leadId, name, phone, phoneDisplay, draft, lastContactedAt, primary }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [body, setBody] = useState(draft);
  const [ua, setUa] = useState("");
  const [error, setError] = useState<string>();
  const [note, setNote] = useState<string>();
  const [pending, start] = useTransition();

  const open = () => {
    setBody(draft);
    setError(undefined);
    setNote(undefined);
    setUa(navigator.userAgent);
    dialog.current?.showModal();
  };

  const log = (closeAfter: boolean) =>
    start(async () => {
      const res = await logTextAction(leadId, body);
      if (res.error) setError(res.error);
      else if (closeAfter) dialog.current?.close();
      else setNote("Logged as texted.");
    });

  const copy = async () => {
    await navigator.clipboard.writeText(body);
    setNote("Copied. Paste it into your texting app, then tap “Mark as texted”.");
  };

  return (
    <>
      <button type="button" onClick={open} className={primary ? "btn-primary" : "btn"}>
        {lastContactedAt ? "Text again" : "Text"}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`text-title-${leadId}`}
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-2xl bg-white p-0 text-body shadow-xl"
      >
        <div className="space-y-4 p-5">
          <div>
            <h2 id={`text-title-${leadId}`} className="text-lg">Text {name}</h2>
            <p className="text-sm text-subtle">{phoneDisplay}</p>
          </div>
          {lastContactedAt && (
            <p className="rounded-lg bg-amber-bg px-3 py-2 text-sm font-medium text-amber">
              You already texted this number on {fmtDay(lastContactedAt)}.
            </p>
          )}
          <label className="block">
            <span className="label">Message</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={8}
              className="field mt-1 text-[0.9375rem] leading-relaxed"
            />
            <span className="mt-1 block text-xs text-subtle">
              {body.length} characters{body.length > 160 ? ` · sends as ${Math.ceil(body.length / 153)} texts` : ""}
            </span>
          </label>
          {error && <p role="alert" className="text-sm font-medium text-berry">{error}</p>}
          {note && <p role="status" className="text-sm font-medium text-teal-700">{note}</p>}
          <div className="flex flex-col gap-2">
            <a
              href={ua ? smsHref(phone, body, ua) : undefined}
              onClick={() => log(true)}
              className="btn-primary"
              aria-disabled={pending}
            >
              Open Messages and log it
            </a>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={copy} className="btn">Copy message</button>
              <button type="button" onClick={() => log(false)} disabled={pending} className="btn">
                Mark as texted
              </button>
            </div>
            <button type="button" onClick={() => dialog.current?.close()} className="btn-ghost">Cancel</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
