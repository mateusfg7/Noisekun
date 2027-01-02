import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    compatibilityDate: "2026-12-17",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@tanstack/react-start/server-entry",
    name: "noisekun",
    observability: { enabled: true },
  },
});
