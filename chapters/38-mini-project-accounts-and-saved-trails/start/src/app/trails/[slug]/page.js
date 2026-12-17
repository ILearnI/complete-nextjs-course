import { notFound } from "next/navigation";
import { trails } from "@/data/trails";

export function generateStaticParams() {
  return trails.map((trail) => ({ slug: trail.slug }));
}

export default async function TrailPage({ params }) {
  const { slug } = await params;
  const trail = trails.find((item) => item.slug === slug);
  if (!trail) notFound();

  return (
    <main className="mx-auto max-w-2xl p-4 md:p-8">
      <h1 className="text-3xl font-semibold">{trail.name}</h1>
      <p className="mt-2 text-muted">
        {`${trail.region}, ${trail.km} km, ${trail.level}`}
      </p>
    </main>
  );
}
