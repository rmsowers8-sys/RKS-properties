export function ScoreBadge({ score }: { score: number }) {
  const tone = score >= 80 ? "bg-emerald-600" : score >= 60 ? "bg-amber-500" : "bg-rose-500";
  return <div className={`inline-flex rounded-full px-3 py-1 text-sm font-bold text-white ${tone}`}>Score {score}/100</div>;
}
