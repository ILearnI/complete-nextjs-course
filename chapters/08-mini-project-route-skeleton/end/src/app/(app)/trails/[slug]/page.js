import { notFound } from "next/navigation";
import { trails } from "@/data/trails";

export function generateStaticParams() {
  return trails.map((trail) => ({ slug: trail.slug }));
}

export default async function TrailPage({ params }) {
  const { slug } = await params;
  const trail = trails.find((t) => t.slug === slug);
  if (!trail) notFound();
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold">{trail.name}</h1>
      <p className="mt-2 text-zinc-600">Details for {slug} are coming soon.</p>
    </main>
  );
}
