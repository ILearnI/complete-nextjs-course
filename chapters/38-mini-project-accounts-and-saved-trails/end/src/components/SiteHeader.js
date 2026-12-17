import Link from "next/link";
import { Suspense } from "react";
import UserMenu from "./UserMenu";

export default function SiteHeader() {
  return (
    <header className="flex flex-wrap gap-x-6 gap-y-1 border-b px-4 py-3 font-medium md:px-8">
      <Link href="/">Trailhead</Link>
      <Link href="/trails">Trails</Link>
      <Link href="/saved">Saved</Link>
      <Suspense fallback={null}>
        <UserMenu />
      </Suspense>
    </header>
  );
}
