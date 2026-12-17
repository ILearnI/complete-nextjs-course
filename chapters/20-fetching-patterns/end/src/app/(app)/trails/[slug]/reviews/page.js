import { trails } from "@/data/trails";
import { reviews } from "@/data/reviews";

export function generateStaticParams() {
  return trails.map((trail) => ({ slug: trail.slug }));
}

export default async function ReviewsPage({ params }) {
  const { slug } = await params;
  const items = reviews.filter((r) => r.trail === slug);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-semibold">Reviews</h1>
      {items.length === 0 && <p className="mt-4">No reviews yet.</p>}
      {items.map((r) => (
        <p key={r.id} className="mt-4">
          {r.rating}/5: {r.text}
        </p>
      ))}
    </main>
  );
}
