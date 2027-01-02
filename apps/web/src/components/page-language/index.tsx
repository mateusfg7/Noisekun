"use client";

import { useEffect } from "react";

import { useLocale, useMessages } from "~/hooks/use-locale";

/**
 * Keeps the tab title and the `lang` of the page in the language in use. The
 * page is served in English and translated here instead of having a URL for each
 * language, so changing it doesn't stop the sounds.
 *
 * The title isn't in the metadata because Next.js would set it back to English.
 */
export function PageLanguage() {
  const locale = useLocale();
  const messages = useMessages();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <title>{`Noisekun — ${messages.app.description}`}</title>;
}
