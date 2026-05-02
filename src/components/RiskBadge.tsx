import { RiskLevel } from "@/lib/types";

const riskStyles: Record<RiskLevel, string> = {
  Low: "bg-emerald-100 text-emerald-800 border-emerald-300",
  Medium: "bg-amber-100 text-amber-800 border-amber-300",
  High: "bg-rose-100 text-rose-800 border-rose-300",
};

export function RiskBadge({ label, risk }: { label: string; risk: RiskLevel }) {
  return <span className={`rounded-full border px-2 py-1 text-xs font-semibold ${riskStyles[risk]}`}>{label}: {risk}</span>;
}
