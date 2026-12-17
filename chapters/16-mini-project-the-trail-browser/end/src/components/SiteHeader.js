"use client";

import { useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import { cn } from "@/lib/cn";

const links = [
  { href: "/", label: "Home" },
  { href: "/trails", label: "Trails" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 p-4">
        <Link href="/" className="text-lg font-semibold">
          Trailhead
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Only phones need this button */}
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            className="rounded-full border px-3 py-1 text-sm md:hidden"
          >
            Menu
          </button>
        </div>
        <nav
          id="menu"
          className={cn(
            open ? "flex" : "hidden",
            "order-last w-full flex-col md:order-none md:flex md:w-auto md:flex-row",
          )}
        >
          {links.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
