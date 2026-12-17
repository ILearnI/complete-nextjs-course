import { trails } from "@/data/trails";

export default function StatsPanel() {
  return (
    <div>
      <h2 className="font-semibold">Trail stats</h2>
      <p className="mt-2 text-sm">{trails.length} trails</p>
    </div>
  );
}
