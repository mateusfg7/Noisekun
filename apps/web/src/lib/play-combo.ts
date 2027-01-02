import type { Combo } from "~/stores/combo-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { useThemeStore } from "~/stores/theme-store";

/**
 * Replaces the sounds that are on with the combo's, and sets its theme. Pass
 * `crossfadeMs` to blend slowly from one to the other.
 */
export function playCombo(combo: Combo, crossfadeMs?: number) {
  const { bulkUpdate, sounds } = useSoundsStateStore.getState();

  const comboSoundIds = new Set(combo.sounds.map((sound) => sound.id));

  const otherSounds = sounds.flatMap((sound) =>
    comboSoundIds.has(sound.id) ? [] : [{ ...sound, active: false }]
  );

  bulkUpdate([...otherSounds, ...combo.sounds], crossfadeMs);
  useThemeStore.getState().setTheme(combo.theme);
}

/** Turns every sound off. */
export function stopSounds(crossfadeMs?: number) {
  const { bulkUpdate, sounds } = useSoundsStateStore.getState();

  bulkUpdate(
    sounds.map((sound) => ({ ...sound, active: false })),
    crossfadeMs
  );
}
