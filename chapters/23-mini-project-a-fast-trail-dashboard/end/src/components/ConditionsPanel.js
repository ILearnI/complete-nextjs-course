import { fetchConditions } from "@/lib/api";

export default async function ConditionsPanel() {
  // A slower service: 3 s
  const conditions = await fetchConditions(3000);

  return (
    <section className="rounded-xl border p-4">
      <h2 className="font-semibold">Trail conditions</h2>
      <ul className="mt-2 space-y-1 text-sm">
        {conditions.map((item) => (
          <li key={item.slug}>{item.name}: {item.status}</li>
        ))}
      </ul>
    </section>
  );
}
