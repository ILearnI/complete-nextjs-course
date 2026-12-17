import { cacheLife, cacheTag } from "next/cache";
import { fetchTrails } from "@/lib/api";

export async function searchTrails(options) {
  "use cache";
  cacheLife("minutes");
  cacheTag("trails");

  return fetchTrails(options);
}
