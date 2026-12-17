import { Suspense } from "react";
import { notFound } from "next/navigation";
import ReviewSection from "@/components/ReviewSection";
import { trails } from "@/data/trails";

export function generateStaticParams() {
  return trails.map((trail) => ({ slug: trail.slug }));
}

export default async function TrailPage({ params }) {
  const { slug } = await params;
  const trail = trails.find((t) => t.slug === slug);
  if (!trail) notFound();

  return (
    <main className="mx-auto max-w-3xl p-4 md:p-8">
      <h1 className="text-3xl font-semibold">{trail.name}</h1>
      <p className="mt-2 text-muted">{`${trail.km} km, ${trail.region}, ${trail.level}`}</p>
      <Suspense fallback={<p className="mt-8">Loading reviews...</p>}>
        <ReviewSection slug={slug} />
      </Suspense>
    </main>
  );
}
