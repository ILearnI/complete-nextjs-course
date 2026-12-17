import Link from "next/link";
import { searchTrails } from "@/lib/trail-search";
import { LEVELS, REGIONS, SORTS } from "@/lib/options";
import { first, pick, toPage } from "@/lib/url";
import Pagination from "@/components/Pagination";
import TrailCard from "@/components/TrailCard";

export default async function TrailResults({ searchParams }) {
  const params = await searchParams;
  const { q, level, region, sort, page } = params;
  const { items, total, pages, ...info } = await searchTrails({
    page: toPage(page),
    q: first(q),
    level: pick(level, LEVELS),
    region: pick(region, REGIONS),
    sort: pick(sort, SORTS),
  });
  if (items.length === 0) {
    return (
      <p className="mt-6">
        No trail matches your search.{" "}
        <Link href="/trails" className="underline">
          Clear all filters
        </Link>
      </p>
    );
  }

  const label = total === 1 ? "trail" : "trails";

  return (
    <div>
      <p className="mt-6 text-sm text-muted">{`${total} ${label}`}</p>
      <ul className="mt-2 space-y-3">
        {items.map((trail) => (
          <li key={trail.slug}>
            <TrailCard trail={trail} />
          </li>
        ))}
      </ul>
      <Pagination current={params} page={info.page} pages={pages} />
    </div>
  );
}
