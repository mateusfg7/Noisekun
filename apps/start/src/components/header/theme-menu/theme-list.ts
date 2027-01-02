import type { Theme } from "~/stores/theme-store";

type ThemeAttrs = {
  id: Theme;
  /**
   * Classes for the theme's preview card. The text color is `!important`
   * because menu items recolor their children on focus.
   */
  preview: string;
};

export const themeList: ThemeAttrs[] = [
  {
    id: "light-theme",
    preview: "bg-theme-light text-theme-light-ink!",
  },
  {
    id: "dark-theme",
    preview: "bg-theme-dark text-theme-dark-ink!",
  },
  {
    id: "transition-theme",
    preview:
      "animate-background-change-sm bg-(--shifting-color) text-theme-transition!",
  },
  {
    id: "room-theme",
    preview: "bg-preview-room text-theme-room!",
  },
  {
    id: "train-theme",
    preview: "bg-preview-train text-theme-train!",
  },
  {
    id: "waterfall-theme",
    preview: "bg-preview-waterfall text-theme-waterfall!",
  },
  {
    id: "camping-theme",
    preview: "bg-preview-camping text-theme-camping!",
  },
];
