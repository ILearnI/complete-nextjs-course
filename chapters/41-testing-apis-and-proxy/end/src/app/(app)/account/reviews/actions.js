"use server";

import { updateTag } from "next/cache";
import { deleteMyReview } from "@/dal/my-reviews";

export async function removeMyReview(formData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) return;
  const slug = await deleteMyReview(id);
  if (!slug) return;
  updateTag("reviews");
  updateTag(`reviews-${slug}`);
}
