import CardGrid from "@/components/CardGrid";
import LevelFilter from "@/components/LevelFilter";
import ThemeToggle from "@/components/ThemeToggle";
import ForecastBadge from "@/components/ForecastBadge";
import { trails } from "@/data/trails";

export default function TrailsPage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-semibold">Trails</h1>
      <ThemeToggle />
      <ForecastBadge />
      <LevelFilter>
        <CardGrid trails={trails} />
      </LevelFilter>
    </main>
  );
}
