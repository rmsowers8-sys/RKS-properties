import Link from "next/link";
import { RiskBadge } from "@/components/RiskBadge";
import { ScoreBadge } from "@/components/ScoreBadge";
import { formatCurrency } from "@/lib/deal-calculations";
import { LandProperty } from "@/lib/types";

export function DealCard({ deal }: { deal: LandProperty }) {
  const isHot = deal.estimatedNetProfit > 10000;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{deal.location}</h3>
          <p className="text-sm text-slate-600">{deal.county} County • {deal.acreage} acres</p>
        </div>
        <ScoreBadge score={deal.score} />
      </div>

      {isHot && <div className="mb-3 rounded-md bg-emerald-50 px-2 py-1 text-sm font-medium text-emerald-700">Potential profit over $10,000</div>}

      <div className="grid grid-cols-2 gap-3 text-sm">
        <p><span className="text-slate-500">Asking</span><br />{formatCurrency(deal.askingPrice)}</p>
        <p><span className="text-slate-500">Max offer</span><br />{formatCurrency(deal.maxOffer)}</p>
        <p><span className="text-slate-500">Est. resale</span><br />{formatCurrency(deal.estimatedResaleValue)}</p>
        <p><span className="text-slate-500">Net profit</span><br />{formatCurrency(deal.estimatedNetProfit)}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <RiskBadge label="Title" risk={deal.titleRisk} />
        <RiskBadge label="Buildability" risk={deal.buildabilityRisk} />
      </div>

      <Link href={`/deals/${deal.parcelId}`} className="mt-4 inline-block text-sm font-semibold text-blue-700 hover:text-blue-900">View parcel details →</Link>
    </article>
  );
}
