import { Button } from "@noisekun/ui/components/button";
import { EraserIcon, Share2Icon, ZapIcon } from "lucide-react";

import { VolumeLevelIcon } from "~/components/ui/volume-level-icon";
import { useComboActions } from "~/hooks/use-combo-actions";
import { useMessages } from "~/hooks/use-locale";
import { useGlobalVolumeStore } from "~/stores/global-volume-store";
import { useGlobalRandomModeStore } from "~/stores/random-mode-store";

import { SaveComboModal } from "./save-combo-modal";

/**
 * Phone-only bar that keeps the sound actions within reach of the thumb. From
 * `sm` up the same actions live in the header and the action row.
 */
export function MobileBar() {
  const { clear, hasActiveSounds, share } = useComboActions();
  const messages = useMessages();

  const globalVolume = useGlobalVolumeStore((state) => state.globalVolume);
  const toggleMuted = useGlobalVolumeStore((state) => state.toggleMuted);

  const randomMode = useGlobalRandomModeStore((state) => state.randomMode);

  const setRandomMode = useGlobalRandomModeStore(
    (state) => state.setRandomMode
  );

  const isMuted = globalVolume === 0;

  return (
    <div className="xs:px-5 pb-safe-bottom pointer-events-none fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md px-3 sm:hidden">
      <fieldset
        aria-label={messages.actions.controls}
        className="border-foreground/10 bg-foreground/10 pointer-events-auto flex rounded-3xl border p-1 shadow-md shadow-black/5 backdrop-blur-lg"
      >
        <Button
          aria-pressed={isMuted}
          data-umami-event="Mute/Unmute global volume"
          onClick={toggleMuted}
          size="bar"
          variant="ghost"
        >
          <VolumeLevelIcon volume={globalVolume} />
          {messages.actions.mute}
        </Button>
        <Button
          aria-pressed={randomMode}
          data-umami-event="Enable/Disable Random Mode"
          onClick={() => {
            setRandomMode(!randomMode);
          }}
          size="bar"
          variant="ghost"
        >
          <ZapIcon />
          {messages.actions.random}
        </Button>
        <SaveComboModal />
        <Button
          data-umami-event="Share Button"
          disabled={!hasActiveSounds}
          onClick={() => {
            void share();
          }}
          size="bar"
          variant="ghost"
        >
          <Share2Icon />
          {messages.actions.share}
        </Button>
        <Button
          data-umami-event="Clear Button"
          disabled={!hasActiveSounds}
          onClick={clear}
          size="bar"
          variant="ghost"
        >
          <EraserIcon />
          {messages.actions.clear}
        </Button>
      </fieldset>
    </div>
  );
}
