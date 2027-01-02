import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { buildServiceWorker } from "./build-service-worker.ts";

export default defineConfig({
  plugins: [
    cloudflare(),
    tailwindcss(),
    // The page is the same for everyone, so it's served as a static file.
    tanstackStart({ prerender: { enabled: true } }),
    // Has to come after Start's plugin.
    react(),
    buildServiceWorker(),
  ],
  resolve: { tsconfigPaths: true },
  server: { port: 3000 },
  preview: { port: 3000 },
});
