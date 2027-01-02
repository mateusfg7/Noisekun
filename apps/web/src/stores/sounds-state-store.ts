import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SoundState = {
  id: string;
  active: boolean;
  volume: number;
  loaded: boolean;
};

/** A slow fade between two sets of sounds. Each one is a new object. */
export type Crossfade = {
  durationMs: number;
};

type States = {
  /** The fade asked for by the last bulk update, if any. */
  crossfade: Crossfade | null;
  sounds: SoundState[];
};

type Actions = {
  getSound: (id: string) => undefined | SoundState;
  setSound: (newState: SoundState) => void;
  /** With `crossfadeMs`, the sounds blend into the new state over that time. */
  bulkUpdate: (soundsStates: SoundState[], crossfadeMs?: number) => void;
};

export type SoundsStateStoreProps = States & Actions;

export const useSoundsStateStore = create<SoundsStateStoreProps>()(
  persist(
    (set, get) => ({
      bulkUpdate(newStates, crossfadeMs) {
        set({
          crossfade:
            crossfadeMs === undefined ? null : { durationMs: crossfadeMs },
          sounds: newStates,
        });
      },
      crossfade: null,
      getSound(id) {
        return get().sounds.find((sound) => sound.id === id);
      },
      setSound(newState) {
        const sounds = get().sounds.filter((sound) => sound.id !== newState.id);
        set({ sounds: [...sounds, newState] });
      },
      sounds: [],
    }),
    { name: "sounds-store", partialize: ({ sounds }) => ({ sounds }) }
  )
);
