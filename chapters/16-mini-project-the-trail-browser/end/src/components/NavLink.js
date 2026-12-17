"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  // Home matches exactly: paths start with /
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
  const base = "rounded px-2 py-1";
  const on = "font-semibold text-brand-700 dark:text-brand-100";
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(base, active ? on : "text-muted")}
    >
      {children}
    </Link>
  );
}
