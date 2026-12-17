import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="flex gap-6 border-t px-8 py-4 text-sm text-zinc-500">
      <span>Trailhead</span>
      <Link href="/privacy">Privacy</Link>
      <Link href="/terms">Terms</Link>
    </footer>
  );
}
