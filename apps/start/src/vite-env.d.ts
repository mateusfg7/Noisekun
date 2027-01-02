/// <reference types="vite/client" />

// oxlint-disable-next-line typescript/consistent-type-definitions -- merges with the one from Vite
interface ImportMetaEnv {
  /** Where the app is served, e.g. `https://noisekun.com`. */
  readonly VITE_SITE_URL?: string;
  readonly VITE_UMAMI_WEBSITE_ID?: string;
}
