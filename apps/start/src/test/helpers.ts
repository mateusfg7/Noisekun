import type { Combo } from "~/stores/combo-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import type { SoundState } from "~/stores/sounds-state-store";

export const createSound = (
  id: string,
  state: Partial<SoundState> = {}
): SoundState => ({ active: false, id, loaded: true, volume: 1, ...state });

/** A combo with one sound, so it's easy to tell which one is playing. */
export const createCombo = (id: string, soundId: string): Combo => ({
  id,
  name: id,
  sounds: [createSound(soundId, { active: true, volume: 0.5 })],
  theme: "dark-theme",
});

export const setSounds = (sounds: SoundState[]) => {
  useSoundsStateStore.setState({ sounds });
};

/** The sounds that are on, as `id:volume`. */
export const getActiveSounds = () =>
  useSoundsStateStore
    .getState()
    .sounds.flatMap(({ active, id, volume }) =>
      active ? [`${id}:${volume}`] : []
    )
    .toSorted();
