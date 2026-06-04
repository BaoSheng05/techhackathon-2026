type BadgeTone = "trust" | "proof" | "risk" | "decision" | "neutral";

const toneClass: Record<BadgeTone, string> = {
  trust: "bg-mist text-fern border-fern/20",
  proof: "bg-white text-ink border-ink/10",
  risk: "bg-[#fff0ed] text-clay border-clay/25",
  decision: "bg-[#fffaf0] text-[#7a5b0c] border-citrine/35",
  neutral: "bg-mist text-ink/64 border-ink/10",
};

export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: BadgeTone }) {
  return <span className={`rounded-lg border px-3 py-2 text-xs font-semibold ${toneClass[tone]}`}>{label}</span>;
}
