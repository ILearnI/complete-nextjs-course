import Link from "next/link";
import Counter from "@/components/Counter";
import { trails } from "@/data/trails";

export default function TrailsLayout({ children }) {
  return (
    <section className="mx-auto w-full max-w-3xl px-8 pt-6">
      <nav className="flex gap-4">
        <Link href="/trails">All</Link>
        <Link href="/trails/popular">Popular</Link>
        <Link href="/trails/easy">Easy</Link>
      </nav>
      <p className="mt-2 text-sm text-zinc-500">{trails.length} trails</p>
      <Counter label="Layout" />
      {children}
    </section>
  );
}
