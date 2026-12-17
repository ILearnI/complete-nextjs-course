import Link from "next/link";

export const metadata = {
  title: { template: "%s | Trailhead" },
};

export default function MarketingLayout({ children }) {
  return (
    <div className="flex flex-1 flex-col">
      <p className="bg-emerald-600 px-8 py-2 text-white">
        Trailhead: plan your next trail
      </p>
      <nav className="flex gap-4 border-b px-8 py-2 text-sm">
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/faq">FAQ</Link>
      </nav>
      {children}
    </div>
  );
}
