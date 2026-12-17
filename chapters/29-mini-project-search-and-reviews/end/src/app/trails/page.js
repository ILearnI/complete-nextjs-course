import { Suspense } from "react";
import SearchBar from "@/components/SearchBar";
import Filters from "@/components/Filters";
import TrailResults from "@/components/TrailResults";

export const metadata = { title: "Trails" };

export default function TrailsPage({ searchParams }) {
  return (
    <main className="mx-auto max-w-3xl p-4 md:p-8">
      <h1 className="text-3xl font-semibold">Trails</h1>
      <Suspense fallback={null}>
        <SearchBar />
      </Suspense>
      <Suspense fallback={null}>
        <Filters searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<p className="mt-6">Loading...</p>}>
        <TrailResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
