import { DealCard } from "@/components/DealCard";
import { counties, filterAndSortDeals } from "@/lib/deals";
import { RiskLevel } from "@/lib/types";

type Props = {
  searchParams: Promise<{ county?: string; minAcreage?: string; maxAskingPrice?: string; titleRisk?: RiskLevel | "Any"; sortBy?: "score" | "profit" | "acreage" | "price" }>;
};

export default async function DealsPage({ searchParams }: Props) {
  const params = await searchParams;
  const deals = filterAndSortDeals({
    county: params.county,
    minAcreage: params.minAcreage ? Number(params.minAcreage) : undefined,
    maxAskingPrice: params.maxAskingPrice ? Number(params.maxAskingPrice) : undefined,
    titleRisk: params.titleRisk,
    sortBy: params.sortBy,
  });

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Deals Dashboard</h1>
      <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Warning: Profit estimates and title/buildability data are not guaranteed. Verify all details with county records and a licensed title company before buying.</p>

      <form className="grid grid-cols-2 gap-3 rounded-xl border bg-white p-4 md:grid-cols-5">
        <select name="county" defaultValue={params.county ?? ""} className="rounded border p-2 text-sm"><option value="">All counties</option>{counties.map((c) => <option key={c} value={c}>{c}</option>)}</select>
        <input name="minAcreage" type="number" step="0.1" defaultValue={params.minAcreage ?? ""} placeholder="Min acreage" className="rounded border p-2 text-sm" />
        <input name="maxAskingPrice" type="number" defaultValue={params.maxAskingPrice ?? ""} placeholder="Max asking price" className="rounded border p-2 text-sm" />
        <select name="titleRisk" defaultValue={params.titleRisk ?? "Any"} className="rounded border p-2 text-sm"><option>Any</option><option>Low</option><option>Medium</option><option>High</option></select>
        <select name="sortBy" defaultValue={params.sortBy ?? "score"} className="rounded border p-2 text-sm"><option value="score">Sort: Score</option><option value="profit">Sort: Profit</option><option value="acreage">Sort: Acreage</option><option value="price">Sort: Price</option></select>
        <button className="col-span-2 rounded bg-slate-900 px-4 py-2 text-sm font-semibold text-white md:col-span-1" type="submit">Apply Filters</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {deals.map((deal) => <DealCard key={deal.parcelId} deal={deal} />)}
      </div>
    </section>
  );
}
