import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  // JSX and React transforms
  plugins: [react()],
  // Our .js components contain JSX
  oxc: { lang: "jsx" },
  resolve: {
    // Same @ alias as the app
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    // A fake browser for components
    environment: "jsdom",
    // A secret for the tests: never the real one
    env: { SESSION_SECRET: "test-secret-0123456789abcdef0123456789" },
    // Jest has its own files
    exclude: [...configDefaults.exclude, "**/*.jest.test.js", "e2e/**"],
    // Report the coverage of our own code
    coverage: {
      provider: "v8",
      include: ["src/lib/**"],
      exclude: [
        "**/*.test.*",
        // Data and a server-only module
        "src/lib/blur.js",
        "src/lib/weather.js",
      ],
      reporter: ["text"],
      // Fail when the lines are under 80%
      thresholds: { lines: 80 },
    },
    // Runs before every test file
    setupFiles: ["./vitest.setup.js"],
  },
});
