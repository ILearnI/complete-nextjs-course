import { Suspense } from "react";
import SavedList from "@/components/SavedList";

export const metadata = { title: "Saved trails" };

export default function SavedPage() {
  return (
    <main className="mx-auto max-w-2xl p-4 md:p-8">
      <h1 className="text-3xl font-semibold">Saved trails</h1>
      <Suspense fallback={<p className="mt-4">Loading...</p>}>
        <SavedList />
      </Suspense>
    </main>
  );
}
