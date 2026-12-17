import { trails } from "@/data/trails";
import TrailList from "./TrailList";

export default function TrailsPage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold">All trails</h1>
      <TrailList items={trails} />
    </main>
  );
}
