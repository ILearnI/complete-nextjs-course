import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    // Same @ alias as the app
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    // The code under test runs on the server
    environment: "node",
    // A secret for the tests: never the real one
    env: { SESSION_SECRET: "test-secret-0123456789abcdef0123456789" },
  },
});
