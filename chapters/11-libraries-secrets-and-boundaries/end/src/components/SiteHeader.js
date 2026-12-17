import NavLink from "./NavLink";
import FavoritesCount from "./FavoritesCount";
import TrailCount from "./TrailCount";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Trailhead" },
  { href: "/trails", label: "Trails" },
  { href: "/conditions", label: "Conditions" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/map", label: "Map" },
  { href: "/guides/getting-started", label: "Guides" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  return (
    <header className="flex gap-6 border-b px-8 py-3 font-medium">
      {links.map((link) => (
        <NavLink key={link.href} href={link.href}>
          {link.label}
        </NavLink>
      ))}
      <TrailCount />
      <ThemeToggle />
      <FavoritesCount />
    </header>
  );
}
