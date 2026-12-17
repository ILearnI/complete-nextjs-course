import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold">Trailhead</h1>
      <Link href="/dashboard" className="mt-4 inline-block underline">
        Open the dashboard
      </Link>
    </main>
  );
}
