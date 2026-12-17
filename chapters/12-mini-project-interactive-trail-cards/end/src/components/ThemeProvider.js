"use client";

import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

const colors = "bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div data-theme={theme} className={`min-h-screen ${colors}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
