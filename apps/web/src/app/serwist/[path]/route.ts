import { randomUUID } from "node:crypto";

import { createSerwistRoute } from "@serwist/turbopack";

// Serves the compiled service worker at /serwist/sw.js.
export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } =
  createSerwistRoute({
    // The page shown offline. Each build has new file names in it, so it always
    // gets a new revision.
    additionalPrecacheEntries: [{ revision: randomUUID(), url: "/?offline" }],
    globPatterns: [
      ".next/static/**/*.{js,css,png,svg,woff2}",
      // Leaves out link previews and store screenshots.
      "public/{bg,icons,sounds}/**/*",
      "public/*",
    ],
    swSrc: "src/app/sw.ts",
    useNativeEsbuild: true,
  });
