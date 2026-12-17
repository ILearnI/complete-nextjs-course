import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  // The server runs already, on the usual port
  use: { baseURL: "http://localhost:3000" },
});
