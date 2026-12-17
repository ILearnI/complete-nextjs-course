"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { trails } from "@/data/trails";
import { reviewSchema } from "@/lib/review-schema";
import { searchTrails } from "@/lib/trail-search";

export async function loadTrails(page) {
  return searchTrails({ page });
}

const API = "http://localhost:4002";

export async function addReview(prevState, formData) {
  const input = {
    trail: formData.get("trail"),
    name: formData.get("name"),
    rating: formData.get("rating"),
    text: formData.get("text"),
  };
  const parsed = reviewSchema.safeParse(input);
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, values: input };
  }
  const known = trails.some((t) => t.slug === parsed.data.trail);
  if (!known) return { errors: {}, values: input, failed: true };
  const response = await fetch(`${API}/reviews`, {
    method: "POST",
    body: JSON.stringify(parsed.data),
  });
  if (!response.ok) return { errors: {}, values: input, failed: true };
  updateTag(`reviews-${parsed.data.trail}`);
  return { errors: {}, values: {}, ok: true };
}
