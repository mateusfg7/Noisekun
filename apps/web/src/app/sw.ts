/// <reference lib="esnext" />
/// <reference lib="webworker" />
import { defaultCache } from "@serwist/turbopack/worker";
import { NetworkOnly, Serwist } from "serwist";
import type { PrecacheEntry, SerwistGlobalConfig } from "serwist";

import { handleSound } from "~/lib/sound-cache";

declare global {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- global interface merging
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  clientsClaim: true,
  fallbacks: {
    entries: [
      {
        matcher: ({ request }) => request.mode === "navigate",
        // Precached in the route that builds this file. The query keeps it
        // from answering for `/`, which should come from the network.
        url: "/?offline",
      },
    ],
  },
  navigationPreload: true,
  precacheEntries: self.__SW_MANIFEST,
  runtimeCaching: [
    {
      handler: handleSound,
      matcher: ({ request, url }) =>
        request.mode === "cors" &&
        url.hostname === "cdn.noisekun.com" &&
        url.pathname.startsWith("/sounds/"),
    },
    {
      handler: new NetworkOnly({ networkTimeoutSeconds: 5 }),
      matcher: ({ request, sameOrigin }) =>
        sameOrigin && request.mode === "navigate",
    },
    ...defaultCache,
  ],
  skipWaiting: true,
});

serwist.addEventListeners();
