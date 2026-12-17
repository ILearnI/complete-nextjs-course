import { Suspense } from "react";
import TrailFeed from "@/components/TrailFeed";
import { searchTrails } from "@/lib/trail-search";

// The first page, from the cache
async function FirstPage() {
  const { items, pages } = await searchTrails({ page: 1 });
  return <TrailFeed first={items} pages={pages} />;
}

export default function FeedPage() {
  return (
    <main className="mx-auto max-w-3xl p-4 md:p-8">
      <h1 className="text-3xl font-semibold">Trail feed</h1>
      <Suspense fallback={<p className="mt-6">Loading...</p>}>
        <FirstPage />
      </Suspense>
    </main>
  );
}
