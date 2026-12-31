import type { Theme } from "~/stores/theme-store";

/** The scenes set as `--theme-image` in the UI package's globals.css. */
const SCENES: Partial<Record<Theme, string>> = {
  "camping-theme": "/bg/camping-fire.gif",
  "room-theme": "/bg/blue-room.gif",
  "train-theme": "/bg/train.gif",
  "waterfall-theme": "/bg/waterfall.gif",
};

const MAX_SCENE_WAIT_MS = 300;

let latestTheme: Theme | null = null;

/**
 * Loads a theme's scene so it is part of the crossfade instead of popping in
 * after it. Gives up quickly: a slow network shouldn't make the pick feel
 * ignored.
 */
async function preloadScene(theme: Theme) {
  const scene = SCENES[theme];

  if (scene === undefined) {
    return;
  }

  const image = new Image();
  image.src = scene;

  await Promise.race([
    image.decode().catch(() => null),
    // oxlint-disable-next-line promise/avoid-new -- setTimeout has no promise API in browsers
    new Promise((resolve) => {
      setTimeout(resolve, MAX_SCENE_WAIT_MS);
    }),
  ]);
}

function setThemeAttribute(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

/** Switches the theme right away. */
export function applyTheme(theme: Theme) {
  latestTheme = theme;
  setThemeAttribute(theme);
}

/**
 * Crossfades the page to the theme. The timing lives in globals.css, next to
 * the themes. Browsers without view transitions switch right away.
 */
export async function crossfadeToTheme(theme: Theme) {
  latestTheme = theme;

  if (
    document.documentElement.dataset.theme === theme ||
    !("startViewTransition" in document)
  ) {
    setThemeAttribute(theme);

    return;
  }

  await preloadScene(theme);

  // Another theme was picked while this one's scene was loading.
  if (latestTheme !== theme) {
    return;
  }

  // The browser runs this a frame later, so use whatever was picked last.
  const transition = document.startViewTransition(() => {
    setThemeAttribute(latestTheme ?? theme);
  });

  // Rejects when the fade is skipped, e.g. by a newer one or in a hidden tab.
  // The theme is still applied then.
  transition.ready.catch(() => null);
}
