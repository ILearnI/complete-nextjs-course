import { z } from "zod";
import { createReview, listReviews } from "@/dal/reviews";
import { apiError, apiJson, preflight, requireClient } from "@/lib/api";
import { findTrail } from "@/lib/trails";

const reviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  text: z.string().trim().min(10).max(400),
});

export function OPTIONS(request) {
  return preflight(request);
}

export async function GET(request, { params }) {
  const { response, headers } = requireClient(request);
  if (response) return response;

  const { slug } = await params;
  if (!findTrail(slug)) return apiError(request, 404, "not_found", "No such trail", headers);
  return apiJson(request, { data: await listReviews(slug) }, 200, headers);
}

export async function POST(request, { params }) {
  const { response, client, headers } = requireClient(request);
  if (response) return response;

  const { slug } = await params;
  const trail = findTrail(slug);
  if (!trail) return apiError(request, 404, "not_found", "No such trail", headers);

  let body;
  try {
    body = await request.json();
  } catch {
    return apiError(request, 400, "invalid_json", "The body must be JSON", headers);
  }
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    const fields = z.flattenError(parsed.error).fieldErrors;
    const error = { code: "invalid_body", message: "The body is not valid", fields };
    return apiJson(request, { error }, 400, headers);
  }
  const saved = await createReview({ slug, ...parsed.data, client });
  return apiJson(request, { data: { id: saved.id } }, 201, headers);
}
