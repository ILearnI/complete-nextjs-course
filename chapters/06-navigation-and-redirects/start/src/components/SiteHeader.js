import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="flex gap-6 border-b px-8 py-3 font-medium">
      <Link href="/">Trailhead</Link>
      <Link href="/trails">Trails</Link>
      <Link href="/guides/getting-started">Guides</Link>
      <Link href="/about">About</Link>
    </header>
  );
}
