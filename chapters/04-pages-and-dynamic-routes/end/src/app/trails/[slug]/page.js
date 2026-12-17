import Link from "next/link";
import { trails } from "@/data/trails";

export function generateStaticParams() {
  return trails.map((trail) => ({ slug: trail.slug }));
}

export default async function TrailPage({ params }) {
  const { slug } = await params;
  const trail = trails.find((t) => t.slug === slug);

  if (!trail) {
    return (
      <main className="mx-auto max-w-3xl p-8">
        <h1 className="text-2xl font-semibold">Trail not found</h1>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <Link href="/trails" className="text-sm underline">
        All trails
      </Link>
      <h1 className="text-3xl font-semibold">{trail.name}</h1>
      <p className="mt-2 text-zinc-600">
        {trail.km} km in the {trail.region}. Level: {trail.level}.
      </p>
      <Link href={`/trails/${slug}/reviews`} className="mt-4 inline-block underline">
        Read the reviews
      </Link>
    </main>
  );
}
