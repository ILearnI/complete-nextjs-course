import { Suspense } from "react";
import PanelSkeleton from "@/components/PanelSkeleton";
import WidgetBoundary from "@/components/WidgetBoundary";
import Overview from "@/components/Overview";
import WeatherPanel from "@/components/WeatherPanel";
import ConditionsPanel from "@/components/ConditionsPanel";

// The tab title and the description
export const metadata = {
  title: "Trail dashboard",
  description: "Live trail conditions and weather.",
};

// Warn me if this page ever blocks
export const instant = true;

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 md:p-8">
      <h1 className="text-3xl font-semibold">Trail dashboard</h1>
      <Overview />
      <div className="grid gap-6 md:grid-cols-2">
        <Suspense fallback={<PanelSkeleton title="Weather, Alps" />}>
          <WeatherPanel region="alps" title="Weather, Alps" />
        </Suspense>
        <WidgetBoundary title="Weather, Coast">
        <Suspense fallback={<PanelSkeleton title="Weather, Coast" />}>
          <WeatherPanel region="coast" title="Weather, Coast" />
        </Suspense>
        </WidgetBoundary>
        <Suspense fallback={<PanelSkeleton title="Trail conditions" />}>
          <ConditionsPanel />
        </Suspense>
      </div>
    </main>
  );
}
