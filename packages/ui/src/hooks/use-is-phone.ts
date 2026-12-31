import { useSyncExternalStore } from "react";

// Everything below Tailwind's `sm` breakpoint.
const QUERY = "(width < 40rem)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);

  query.addEventListener("change", onChange);

  return () => {
    query.removeEventListener("change", onChange);
  };
}

/**
 * Whether the screen is narrower than `sm`. Prefer the `sm:` variant for
 * styles: this is for rendering a different component, and it is always false
 * on the server.
 */
export const useIsPhone = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
