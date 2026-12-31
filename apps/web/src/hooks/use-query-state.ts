"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

export function useQueryState(key: string, defaultValue = "") {
  const searchParams = useSearchParams();

  const [value, setValue] = useState(
    () => searchParams.get(key) ?? defaultValue
  );

  // Write to the URL from the setter rather than from an effect, and through the
  // History API rather than the router: `router.replace` scrolls to the top and
  // can drop updates made close together. Next.js keeps `useSearchParams` in
  // sync with it.
  const setQueryValue = useCallback(
    (newValue: string) => {
      if (newValue === value) {
        return;
      }

      setValue(newValue);

      const newParams = new URLSearchParams(window.location.search);

      if (newValue) {
        newParams.set(key, newValue);
      } else {
        newParams.delete(key);
      }

      window.history.replaceState(null, "", `?${newParams.toString()}`);
    },
    [key, value]
  );

  return [value, setQueryValue] as const;
}
