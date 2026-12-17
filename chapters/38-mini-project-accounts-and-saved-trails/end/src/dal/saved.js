import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { savedTrails } from "@/db/schema";
import { verifySession } from "@/dal/auth";
import { trails } from "@/data/trails";

// The slugs saved by the user, newest first
export async function listSavedSlugs() {
  const { userId } = await verifySession();
  const rows = db
    .select({ slug: savedTrails.slug })
    .from(savedTrails)
    .where(eq(savedTrails.userId, userId))
    .orderBy(desc(savedTrails.createdAt))
    .all();
  return rows.map((row) => row.slug);
}

// Did the signed in user save this trail?
export async function isSaved(slug) {
  const { userId } = await verifySession();
  const mine = and(eq(savedTrails.userId, userId), eq(savedTrails.slug, slug));
  return db.select().from(savedTrails).where(mine).get() !== undefined;
}

// Save or unsave. False for an unknown trail
export async function setSaved(slug, saved) {
  const { userId } = await verifySession();
  if (!trails.some((trail) => trail.slug === slug)) return false;
  if (saved) {
    db.insert(savedTrails).values({ userId, slug }).onConflictDoNothing().run();
  } else {
    const mine = and(eq(savedTrails.userId, userId), eq(savedTrails.slug, slug));
    db.delete(savedTrails).where(mine).run();
  }
  return true;
}
