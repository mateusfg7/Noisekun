import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

import { useComboStore } from "~/stores/combo-store";
import { useGlobalVolumeStore } from "~/stores/global-volume-store";
import { useLocaleStore } from "~/stores/locale-store";
import { usePlaylistStore } from "~/stores/playlist-store";
import { usePomodoroStore } from "~/stores/pomodoro-store";
import { useGlobalRandomModeStore } from "~/stores/random-mode-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { useThemeStore } from "~/stores/theme-store";
import { useUserInteractionStore } from "~/stores/user-interaction-store";

function resetStores() {
  useComboStore.setState(useComboStore.getInitialState(), true);
  useGlobalRandomModeStore.setState(
    useGlobalRandomModeStore.getInitialState(),
    true
  );
  useGlobalVolumeStore.setState(useGlobalVolumeStore.getInitialState(), true);
  useLocaleStore.setState(useLocaleStore.getInitialState(), true);
  usePlaylistStore.setState(usePlaylistStore.getInitialState(), true);
  usePomodoroStore.setState(usePomodoroStore.getInitialState(), true);
  useSoundsStateStore.setState(useSoundsStateStore.getInitialState(), true);
  useThemeStore.setState(useThemeStore.getInitialState(), true);
  useUserInteractionStore.setState(
    useUserInteractionStore.getInitialState(),
    true
  );
}

// jsdom has no media playback, media queries or animations.
beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, "load").mockReturnValue();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();

  vi.stubGlobal("matchMedia", (query: string) =>
    Object.assign(new EventTarget(), { matches: false, media: query })
  );

  vi.stubGlobal("scrollTo", vi.fn<typeof window.scrollTo>());

  Object.assign(Element.prototype, { getAnimations: () => [] });
});

afterEach(() => {
  cleanup();
  resetStores();
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});
