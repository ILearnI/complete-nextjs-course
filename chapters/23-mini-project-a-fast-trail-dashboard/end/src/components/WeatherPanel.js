import { fetchWeather } from "@/lib/api";

export default async function WeatherPanel({ region, title }) {
  // A delay of 1.5 s imitates a slow service
  const weather = await fetchWeather(region, 1500);

  return (
    <section className="rounded-xl border p-4">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-2 text-lg">{weather.summary}</p>
      <p className="text-sm text-muted">{weather.temp} °C</p>
    </section>
  );
}
