"use server";

import { revalidatePath } from "next/cache";
import { setSaved } from "@/dal/saved";

export async function saveTrail(slug, saved) {
  // Arguments come from the browser: check them
  if (typeof slug !== "string" || typeof saved !== "boolean") return;
  const done = await setSaved(slug, saved);
  if (done) revalidatePath("/saved");
}
