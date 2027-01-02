import { useEffect } from "react";

/** Registers the service worker, which only production builds have. */
export function useServiceWorker() {
  useEffect(() => {
    if (import.meta.env.PROD && "serviceWorker" in navigator) {
      // The app still works online without it, e.g. in private windows.
      navigator.serviceWorker.register("/sw.js").catch(() => null);
    }
  }, []);
}
