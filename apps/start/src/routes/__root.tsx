import nunito300 from "@fontsource/nunito/files/nunito-latin-300-normal.woff2?url";
import nunito600 from "@fontsource/nunito/files/nunito-latin-600-normal.woff2?url";
import { Toaster } from "@noisekun/ui/components/sonner";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";

import { PageLanguage } from "~/components/page-language";
import { useServiceWorker } from "~/hooks/use-service-worker";
import { en } from "~/i18n/en";

import styles from "../styles.css?url";

const APP_NAME = "Noisekun";

const APP_DESCRIPTION = en.app.description;

const { VITE_SITE_URL = "", VITE_UMAMI_WEBSITE_ID = "" } = import.meta.env;

const SITE_URL = VITE_SITE_URL === "" ? "http://localhost:3000" : VITE_SITE_URL;

const KEYWORDS = [
  "noise",
  "sound",
  "ambience",
  "relaxing",
  "productive",
  "noisli",
  "noisekun",
];

// Link previews need absolute URLs.
const BANNER_URL = new URL("/images/banner.png", SITE_URL).href;

const preloadFont = (href: string) => ({
  as: "font",
  crossOrigin: "anonymous" as const,
  rel: "preload",
  type: "font/woff2",
  href,
});

function RootDocument() {
  useServiceWorker();

  return (
    // The theme is restored on the client, which rewrites `data-theme`.
    <html data-theme="transition-theme" lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="antialiased">
        <PageLanguage />
        <Outlet />
        <Toaster
          // Clears the phone bottom bar.
          mobileOffset={{
            bottom: "var(--spacing-bar-clearance)",
          }}
          position="bottom-right"
        />
        <Scripts />
      </body>
    </html>
  );
}

export const Route = createRootRoute({
  component: RootDocument,
  head: () => ({
    links: [
      preloadFont(nunito300),
      preloadFont(nunito600),
      { href: styles, rel: "stylesheet" },
      { href: "/manifest.json", rel: "manifest" },
      { href: "/icons/icon-512x512.png", rel: "icon", type: "image/png" },
      { href: "/icons/icon-192x192.png", rel: "apple-touch-icon" },
      { href: "https://github.com/mateusfg7", rel: "author" },
    ],
    // The title is in `PageLanguage`, which translates it.
    meta: [
      { charSet: "utf-8" },
      {
        content:
          "width=device-width, initial-scale=1, minimum-scale=1, viewport-fit=cover",
        name: "viewport",
      },
      { content: "#04A2DC", name: "theme-color" },
      { content: APP_DESCRIPTION, name: "description" },
      { content: APP_NAME, name: "application-name" },
      { content: "Mateus Felipe Gonçalves", name: "author" },
      { content: KEYWORDS.join(","), name: "keywords" },
      { content: "telephone=no", name: "format-detection" },
      { content: "yes", name: "mobile-web-app-capable" },
      { content: APP_NAME, name: "apple-mobile-web-app-title" },
      {
        content: "black-translucent",
        name: "apple-mobile-web-app-status-bar-style",
      },
      { content: APP_NAME, property: "og:title" },
      { content: APP_DESCRIPTION, property: "og:description" },
      { content: new URL("/", SITE_URL).href, property: "og:url" },
      { content: BANNER_URL, property: "og:image" },
      { content: "website", property: "og:type" },
      { content: "summary_large_image", name: "twitter:card" },
      { content: APP_NAME, name: "twitter:title" },
      { content: APP_DESCRIPTION, name: "twitter:description" },
      { content: BANNER_URL, name: "twitter:image" },
    ],
    scripts:
      VITE_UMAMI_WEBSITE_ID === ""
        ? []
        : [
            {
              async: true,
              "data-website-id": VITE_UMAMI_WEBSITE_ID,
              src: "https://analytics.mateusf.com/script.js",
            },
          ],
  }),
});
