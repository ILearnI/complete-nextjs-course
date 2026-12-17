import Link from "next/link";

export default function MarketingLayout({ children }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex gap-6 bg-emerald-700 px-8 py-3 text-white">
        <Link href="/">Trailhead</Link>
        <Link href="/about">About</Link>
      </header>
      {children}
    </div>
  );
}
