"use client";

import { useEffect } from "react";
import { useMount } from "react-use";

import { ActionButtons } from "~/components/action-buttons";
import { Footer } from "~/components/footer";
import { Header } from "~/components/header";
import { InteractionModal } from "~/components/interaction-modal";
import { MobileBar } from "~/components/mobile-bar";
import { SoundButton } from "~/components/sound";
import { sounds } from "~/data/sounds";
import { usePlaylistTimer } from "~/hooks/use-playlist-timer";
import { useQueryState } from "~/hooks/use-query-state";
import { useRandomMode } from "~/hooks/use-random-mode";
import { applyTheme, crossfadeToTheme } from "~/lib/apply-theme";
import { syncShiftingColor } from "~/lib/sync-shifting-color";
import { useThemeStore } from "~/stores/theme-store";
import { useUserInteractionStore } from "~/stores/user-interaction-store";

export function Home() {
  const currTheme = useThemeStore((state) => state.theme);
  const isThemePicked = useThemeStore((state) => state.isPicked);

  const setUserHasInteracted = useUserInteractionStore(
    (state) => state.setUserHasInteracted
  );

  useRandomMode();
  usePlaylistTimer();

  const [querySounds] = useQueryState("sounds");

  // Themes live on <html> so portalled popups (dialogs, menus, toasts)
  // pick up the same tokens as the page.
  useEffect(() => {
    if (isThemePicked) {
      void crossfadeToTheme(currTheme);
    } else {
      applyTheme(currTheme);
    }
  }, [currTheme, isThemePicked]);

  useEffect(() => syncShiftingColor(), []);

  // Only the initial URL matters: a shared link with sounds needs a click
  // before autoplay is allowed, anything else counts as interacted.
  useMount(() => {
    if (!querySounds.length) {
      setUserHasInteracted(true);
    }
  });

  return (
    <div className="text-foreground xs:px-5 pt-safe-top pb-bar-clearance mx-auto flex min-h-dvh w-full max-w-md flex-col justify-between gap-4 px-3 sm:w-fit sm:max-w-none sm:gap-16 sm:pb-0">
      <Header />
      <main className="flex flex-1 flex-col gap-3">
        <ActionButtons />
        <div className="xs:grid-cols-3 mx-auto grid w-full grid-cols-2 justify-items-center gap-x-2 gap-y-3 sm:w-fit sm:grid-cols-4 sm:gap-x-6 md:grid-cols-5 lg:grid-cols-6">
          {sounds.map((sound) => (
            <SoundButton key={sound.id} sound={sound} />
          ))}
        </div>
      </main>
      <Footer />
      <MobileBar />
      <InteractionModal />
    </div>
  );
}
