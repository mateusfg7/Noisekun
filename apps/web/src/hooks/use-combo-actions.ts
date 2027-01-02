import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { clearSounds } from "~/lib/clear-sounds";
import { useComboStore } from "~/stores/combo-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { useThemeStore } from "~/stores/theme-store";
import { randomString } from "~/utils/random-string";

import { useMessages } from "./use-locale";

const UNDO_CLEAR_MS = 8000;

/** The last undo message, so clearing again replaces it. */
let undoToastId: number | string | undefined;

/** Save, share and clear the sounds that are on. */
export function useComboActions() {
  const messages = useMessages();
  const searchParams = useSearchParams();

  const sounds = useSoundsStateStore((state) => state.sounds);
  const theme = useThemeStore((state) => state.theme);
  const saveCombo = useComboStore((state) => state.saveCombo);

  const activeSounds = sounds.filter((sound) => sound.active);

  function save(name: string) {
    saveCombo({ id: randomString(6), sounds: activeSounds, name, theme });
  }

  async function share() {
    const url = `${window.location.origin}/?${searchParams}`;

    try {
      await navigator.clipboard.writeText(url);
      toast.success(messages.combos.copied);
    } catch {
      toast.error(messages.combos.copyFailed);
    }
  }

  function clear() {
    const undo = clearSounds();

    if (undoToastId !== undefined) {
      toast.dismiss(undoToastId);
    }

    undoToastId = toast(messages.actions.cleared, {
      action: { label: messages.actions.undo, onClick: undo },
      duration: UNDO_CLEAR_MS,
    });
  }

  return { hasActiveSounds: activeSounds.length > 0, clear, save, share };
}
