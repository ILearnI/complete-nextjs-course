import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { reviews } from "@/db/schema";

// The newest reviews of a trail, at most 50
export async function listReviews(slug) {
  return db
    .select({
      id: reviews.id,
      rating: reviews.rating,
      text: reviews.text,
      client: reviews.client,
    })
    .from(reviews)
    .where(eq(reviews.slug, slug))
    .orderBy(desc(reviews.id))
    .limit(50)
    .all();
}

// Add a review, written by a client
export async function createReview({ slug, rating, text, client }) {
  return db
    .insert(reviews)
    .values({ slug, rating, text, client })
    .returning({ id: reviews.id })
    .get();
}

// Remove a review: true when it existed
export async function removeReview(id) {
  return db.delete(reviews).where(eq(reviews.id, id)).run().changes === 1;
}
