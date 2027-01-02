import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { getManifest } from "@serwist/build";
import { build } from "esbuild";
import type { Plugin } from "vite";

/**
 * Builds `src/sw.ts` into `/sw.js`, with the list of files to save for offline
 * use. It reads the finished build, so it has to come after Start's plugin,
 * which prerenders the page.
 */
export const buildServiceWorker = (): Plugin => ({
  apply: "build",
  buildApp: {
    async handler({ config, environments }) {
      const clientDir = path.resolve(
        config.root,
        environments.client.config.build.outDir
      );

      const html = await readFile(path.join(clientDir, "index.html"));

      const { count, manifestEntries, size, warnings } = await getManifest({
        additionalPrecacheEntries: [
          // The page shown offline.
          {
            revision: createHash("sha256").update(html).digest("hex"),
            url: "/?offline",
          },
        ],
        globDirectory: clientDir,
        globPatterns: [
          "assets/**/*.{js,css,png,svg,woff2}",
          // Leaves out link previews and store screenshots.
          "{bg,icons,sounds}/**/*",
          "{favicon.png,manifest.json,robots.txt}",
        ],
      });

      // A file left out here would be missing offline.
      if (warnings.length > 0) {
        throw new Error(warnings.join("\n"));
      }

      await build({
        bundle: true,
        define: {
          "process.env.NODE_ENV": '"production"',
          "self.__SW_MANIFEST": JSON.stringify(manifestEntries),
        },
        entryPoints: [path.join(config.root, "src/sw.ts")],
        minify: true,
        outfile: path.join(clientDir, "sw.js"),
        target: "es2022",
      });

      config.logger.info(
        `Built sw.js, which saves ${count} files (${Math.round(size / 1024)} KiB).`
      );
    },
    order: "post",
  },
  // Start also uses it, and this has to run after.
  enforce: "post",
  name: "noisekun:build-service-worker",
});
