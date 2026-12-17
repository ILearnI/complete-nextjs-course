import { cacheLife, cacheTag } from "next/cache";
import ReviewForm from "@/components/ReviewForm";
import { fetchReviews } from "@/lib/api";

export default async function ReviewSection({ slug }) {
  "use cache";
  cacheLife("minutes");
  cacheTag(`reviews-${slug}`);

  const reviews = await fetchReviews(slug);

  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold">Reviews</h2>
      {reviews.length === 0 && <p className="mt-2 text-sm">No reviews yet.</p>}
      <ul className="mt-2 space-y-2">
        {reviews.map((review, index) => (
          <li key={index}>{`${review.name}: ${review.rating}/5, ${review.text}`}</li>
        ))}
      </ul>
      <ReviewForm slug={slug} />
    </section>
  );
}
