import { getOverview } from "@/lib/overview";

export default async function Overview() {
  const overview = await getOverview();

  return (
    <section className="rounded-xl border p-4">
      <h2 className="font-semibold">Overview</h2>
      <p className="mt-2 text-sm">
        {overview.total} trails, {overview.km.toFixed(1)} km, {overview.easy} easy
      </p>
      <p className="text-xs text-muted">{`Loaded from the API ${overview.loads} time(s)`}</p>
    </section>
  );
}
