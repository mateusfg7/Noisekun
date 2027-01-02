import { DEFAULT_LOCALE, detectLocale, getMessages } from "~/i18n";
import { useLocaleStore } from "~/stores/locale-store";

import { useIsClient } from "./use-is-client";

/** The language in use: the picked one, or else the browser's. */
export function useLocale() {
  const pickedLocale = useLocaleStore((state) => state.pickedLocale);

  // The server can't tell the language, so it renders the default one.
  const isClient = useIsClient();

  if (!isClient) {
    return DEFAULT_LOCALE;
  }

  return pickedLocale ?? detectLocale();
}

/** The app's texts in the language in use. */
export const useMessages = () => getMessages(useLocale());
