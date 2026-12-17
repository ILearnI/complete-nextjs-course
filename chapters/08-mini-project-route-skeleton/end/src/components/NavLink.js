"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, match = href, children }) {
  const pathname = usePathname();
  const active = pathname.startsWith(match);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={active ? "font-semibold underline" : "text-zinc-500"}
    >
      {children}
    </Link>
  );
}
