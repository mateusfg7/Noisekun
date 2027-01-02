import { create } from "zustand";

export type Theme =
  | "transition-theme"
  | "dark-theme"
  | "light-theme"
  | "room-theme"
  | "train-theme"
  | "waterfall-theme"
  | "camping-theme";

type States = {
  /** Whether the user picked the theme, rather than it being restored. */
  isPicked: boolean;
  theme: Theme;
};

type Actions = {
  /** Sets the saved theme on load, without the crossfade a pick gets. */
  restoreTheme: (savedTheme: Theme) => void;
  setTheme: (newTheme: Theme) => void;
};

export type ThemeStoreProps = States & Actions;

export const useThemeStore = create<ThemeStoreProps>((set) => ({
  isPicked: false,
  restoreTheme: (savedTheme) => {
    set(() => ({ isPicked: false, theme: savedTheme }));
  },
  setTheme: (newTheme) => {
    set(() => ({ isPicked: true, theme: newTheme }));
  },
  theme: "transition-theme",
}));
