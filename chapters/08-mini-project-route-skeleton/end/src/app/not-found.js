import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-2 text-zinc-600">This trail went off the map.</p>
      <Link href="/" className="mt-4 inline-block underline">
        Back to the start
      </Link>
    </main>
  );
}
