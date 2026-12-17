import { apiError, preflight, requireClient } from "@/lib/api";
import { cachedJson } from "@/lib/etag";
import { findTrail } from "@/lib/trails";

export function OPTIONS(request) {
  return preflight(request);
}

export async function GET(request, { params }) {
  const { response, headers } = requireClient(request);
  if (response) return response;

  const { slug } = await params;
  const trail = findTrail(slug);
  if (!trail) return apiError(request, 404, "not_found", "No such trail", headers);
  return cachedJson(request, { data: trail }, headers);
}
