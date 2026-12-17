import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    // Same @ alias as the app
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  // The code under test runs on the server
  test: { environment: "node" },
});
