"use client";

export default function DashboardError({ retry }) {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-2xl font-semibold">The dashboard is unavailable</h1>
      <button onClick={() => retry()} className="mt-4 underline">
        Try again
      </button>
    </main>
  );
}
