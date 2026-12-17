import Link from "next/link";

export default function AppLayout({ children }) {
  return (
    <div className="flex flex-1 flex-col">
      <p className="bg-zinc-900 px-8 py-2 text-white">Trailhead app</p>
      <nav className="flex gap-4 border-b px-8 py-2 text-sm">
        <Link href="/trails">Trails</Link>
        <Link href="/guides/getting-started">Guides</Link>
        <Link href="/docs">Docs</Link>
      </nav>
      {children}
    </div>
  );
}
