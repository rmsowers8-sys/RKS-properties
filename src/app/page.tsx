import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-slate-900 p-6 text-white">
        <h1 className="text-3xl font-bold">Vacant Land Deal Finder</h1>
        <p className="mt-2 max-w-2xl text-slate-200">Analyze North Florida vacant parcels, estimate flip profits, and spot title/buildability risk before making offers.</p>
        <Link href="/deals" className="mt-4 inline-block rounded-lg bg-white px-4 py-2 font-semibold text-slate-900">Open Deals Dashboard</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-4"><h2 className="font-semibold">Profit-driven scoring</h2><p className="text-sm text-slate-600">Weighted model across profit, risk, access/buildability, and demand.</p></div>
        <div className="rounded-xl border bg-white p-4"><h2 className="font-semibold">Vacant land only</h2><p className="text-sm text-slate-600">All records are seeded as vacant land opportunities.</p></div>
        <div className="rounded-xl border bg-white p-4"><h2 className="font-semibold">Simple, mobile-first UI</h2><p className="text-sm text-slate-600">Designed for quick filtering and offer decisions on the go.</p></div>
      </div>
    </section>
  );
}
