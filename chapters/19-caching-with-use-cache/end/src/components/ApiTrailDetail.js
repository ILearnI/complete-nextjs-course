import { notFound } from "next/navigation";
import { fetchTrail, fetchTrails } from "@/lib/api";

export default async function ApiTrailDetail({ params }) {
  // params is a promise: await it
  const { slug } = await params;
  const trail = await fetchTrail(slug, 600);
  if (!trail) notFound();
  const all = await fetchTrails(600);

  return (
    <div className="mt-4">
      <h2 className="text-xl font-semibold">{trail.name}</h2>
      <p>{`${trail.km} km, ${trail.level}`}</p>
      <p className="mt-4 text-sm text-muted">
        {`${all.length - 1} other trails`}
      </p>
    </div>
  );
}
