import type { LineType } from "@/lib/types";

const SCORE_STYLES = [
  "bg-surface text-subtle", // 0: has a fine site
  "bg-amber-bg text-amber", // 1: outdated
  "bg-mint-100 text-mint-700", // 2: social only
  "bg-teal-700 text-white", // 3: no site
];

export function ScoreBadge({ score, reason }: { score: number; reason: string }) {
  return (
    <span className={`chip ${SCORE_STYLES[score] ?? SCORE_STYLES[0]}`} title={`Lead score ${score} of 3`}>
      {reason}
    </span>
  );
}

const LINE: Record<LineType | "unchecked" | "nophone", { label: string; cls: string; title: string }> = {
  mobile: { label: "Mobile", cls: "bg-mint-200 text-teal-900", title: "Cell phone: a text will go through" },
  voip: { label: "VoIP: maybe", cls: "bg-amber-bg text-amber", title: "Internet line (e.g. Google Voice). Many take texts, some don't." },
  landline: { label: "Landline", cls: "bg-surface text-subtle", title: "Can't receive texts. Call instead." },
  tollfree: { label: "Toll-free", cls: "bg-surface text-subtle", title: "Toll-free lines usually can't receive texts." },
  unknown: { label: "Unknown line", cls: "bg-surface text-subtle", title: "The carrier lookup couldn't tell." },
  unchecked: { label: "Not checked", cls: "border border-dashed border-line text-subtle", title: "Line type hasn't been looked up yet." },
  nophone: { label: "No phone", cls: "bg-surface text-subtle", title: "Google has no phone number for this business." },
};

export function LineBadge({ lineType, hasPhone }: { lineType: LineType | null; hasPhone: boolean }) {
  const s = LINE[!hasPhone ? "nophone" : lineType ?? "unchecked"];
  return <span className={`chip ${s.cls}`} title={s.title}>{s.label}</span>;
}

export function canText(lineType: LineType | null) {
  return lineType === "mobile" || lineType === "voip";
}
