import { notFound } from "next/navigation";
import { RiskBadge } from "@/components/RiskBadge";
import { ScoreBadge } from "@/components/ScoreBadge";
import { formatCurrency } from "@/lib/deal-calculations";
import { getDealByParcelId } from "@/lib/deals";

export default async function ParcelPage({ params }: { params: Promise<{ parcelId: string }> }) {
  const { parcelId } = await params;
  const deal = getDealByParcelId(parcelId);

  if (!deal) return notFound();

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">{deal.location}</h1><ScoreBadge score={deal.score} /></div>
      <p className="text-sm text-slate-600">Parcel ID: {deal.parcelId} • {deal.county} County • {deal.acreage} acres</p>
      <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Important: Profit, title status, and buildability assumptions are estimates. Confirm with title company, survey, and due diligence professionals.</p>

      <div className="grid gap-3 rounded-xl border bg-white p-4 md:grid-cols-3">
        <p><span className="text-slate-500">Asking Price</span><br />{formatCurrency(deal.askingPrice)}</p>
        <p><span className="text-slate-500">Estimated Resale</span><br />{formatCurrency(deal.estimatedResaleValue)}</p>
        <p><span className="text-slate-500">Estimated Net Profit</span><br />{formatCurrency(deal.estimatedNetProfit)}</p>
        <p><span className="text-slate-500">Max Offer</span><br />{formatCurrency(deal.maxOffer)}</p>
        <p><span className="text-slate-500">Closing Costs</span><br />{formatCurrency(deal.estimatedClosingCosts)}</p>
        <p><span className="text-slate-500">Holding Costs</span><br />{formatCurrency(deal.estimatedHoldingCosts)}</p>
      </div>

      <div className="space-y-2 rounded-xl border bg-white p-4">
        <h2 className="font-semibold">Risk & Land Profile</h2>
        <div className="flex flex-wrap gap-2"><RiskBadge label="Title" risk={deal.titleRisk} /><RiskBadge label="Buildability" risk={deal.buildabilityRisk} /></div>
        <p className="text-sm"><b>Zoning:</b> {deal.zoning}</p>
        <p className="text-sm"><b>Flood Zone:</b> {deal.floodZone}</p>
        <p className="text-sm"><b>Road Access:</b> {deal.roadAccess}</p>
        <p className="text-sm"><b>Owner Type:</b> {deal.ownerType}</p>
        <p className="text-sm"><b>Notes:</b> {deal.notes}</p>
      </div>
    </section>
  );
}
