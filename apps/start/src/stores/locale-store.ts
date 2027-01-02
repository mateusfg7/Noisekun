import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Locale } from "~/i18n";

type States = {
  /** The language picked in the settings. `null` follows the browser. */
  pickedLocale: Locale | null;
};

type Actions = {
  setLocale: (locale: Locale) => void;
};

export type LocaleStoreProps = States & Actions;

export const useLocaleStore = create<LocaleStoreProps>()(
  persist(
    (set) => ({
      pickedLocale: null,
      setLocale: (locale) => {
        set({ pickedLocale: locale });
      },
    }),
    { name: "locale-store", version: 1 }
  )
);
