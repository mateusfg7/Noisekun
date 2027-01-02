import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { useComboStore } from "~/stores/combo-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { useThemeStore } from "~/stores/theme-store";
import { randomString } from "~/utils/random-string";

import { useMessages } from "./use-locale";

/** Save, share and clear the sounds that are on. */
export function useComboActions() {
  const messages = useMessages();
  const searchParams = useSearchParams();

  const sounds = useSoundsStateStore((state) => state.sounds);
  const bulkSoundUpdate = useSoundsStateStore((state) => state.bulkUpdate);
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
    bulkSoundUpdate(sounds.map((sound) => ({ ...sound, active: false })));
  }

  return { hasActiveSounds: activeSounds.length > 0, clear, save, share };
}
