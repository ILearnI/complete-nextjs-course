import { apiError, preflight, requireClient } from "@/lib/api";
import { cachedJson } from "@/lib/etag";
import { paginate, readPaging } from "@/lib/paginate";
import { LEVELS, REGIONS, filterTrails } from "@/lib/trails";

export function OPTIONS(request) {
  return preflight(request);
}

export async function GET(request) {
  const { response, headers } = requireClient(request);
  if (response) return response;

  const { searchParams } = new URL(request.url);
  const region = searchParams.get("region") ?? undefined;
  const level = searchParams.get("level") ?? undefined;
  if (region && !REGIONS.includes(region)) {
    return apiError(request, 400, "invalid_region", "Unknown region", headers);
  }
  if (level && !LEVELS.includes(level)) {
    return apiError(request, 400, "invalid_level", "Unknown level", headers);
  }
  const items = filterTrails({ region, level });
  return cachedJson(request, paginate(items, readPaging(searchParams)), headers);
}
