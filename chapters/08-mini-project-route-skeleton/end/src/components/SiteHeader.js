import Link from "next/link";
import NavLink from "./NavLink";

export default function SiteHeader() {
  return (
    <header className="flex gap-6 border-b px-8 py-3">
      <Link href="/" className="font-semibold">Trailhead</Link>
      <NavLink href="/trails">Trails</NavLink>
      <NavLink href="/guides/gear" match="/guides">Guides</NavLink>
      <NavLink href="/dashboard">Dashboard</NavLink>
    </header>
  );
}
