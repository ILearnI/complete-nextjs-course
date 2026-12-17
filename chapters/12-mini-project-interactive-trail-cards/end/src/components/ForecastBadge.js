import { getForecast } from "@/lib/weather";

export default function ForecastBadge() {
  const forecast = getForecast("alps");
  return (
    <p className="mt-2 text-sm">
      Alps: {forecast.summary}. API key: {forecast.key}.
    </p>
  );
}
