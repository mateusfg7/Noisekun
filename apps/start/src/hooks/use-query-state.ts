import { useCallback, useState } from "react";

const getParams = () => new URLSearchParams(window.location.search);

/**
 * State kept in the query string. It reads the URL on the first render, so only
 * use it in components that aren't rendered on the server.
 */
export function useQueryState(key: string, defaultValue = "") {
  const [value, setValue] = useState(
    () => getParams().get(key) ?? defaultValue
  );

  // Write to the URL from the setter rather than from an effect, and through the
  // History API rather than the router, which applies navigations later and can
  // drop updates made close together.
  const setQueryValue = useCallback(
    (newValue: string) => {
      if (newValue === value) {
        return;
      }

      setValue(newValue);

      const newParams = getParams();

      if (newValue) {
        newParams.set(key, newValue);
      } else {
        newParams.delete(key);
      }

      // The router keeps its own data in the history state.
      window.history.replaceState(
        window.history.state,
        "",
        `?${newParams.toString()}`
      );
    },
    [key, value]
  );

  return [value, setQueryValue] as const;
}
