import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    compatibilityDate: "2026-12-17",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["noisekun.com", "www.noisekun.com"],
    entrypoint: "@tanstack/react-start/server-entry",
    name: "noisekun",
    observability: { enabled: true },
    previewUrls: true,
    // Off by default once there are domains, and the previews are served there.
    workersDev: true,
  },
});
