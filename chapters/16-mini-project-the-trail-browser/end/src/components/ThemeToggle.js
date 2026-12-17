"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";
  return (
    <button onClick={() => setTheme(next)} className="rounded-full border px-3 py-1 text-sm">
      {next} theme
    </button>
  );
}
