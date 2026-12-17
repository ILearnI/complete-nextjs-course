import { Suspense } from "react";
import { trails } from "@/data/trails";
import TrailBrowser from "./_components/TrailBrowser";
import DirectionalTransition from "@/components/DirectionalTransition";

export default function TrailsPage() {
  return (
    <DirectionalTransition className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold">All trails</h1>
      <Suspense fallback={<p className="mt-4 text-sm">Loading filters...</p>}>
        <TrailBrowser items={trails} />
      </Suspense>
    </DirectionalTransition>
  );
}
