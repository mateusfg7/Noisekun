import { create } from "zustand";

type States = {
  globalVolume: number;
  volumeBeforeMute: number;
};

type Actions = {
  setGlobalVolume: (newGlobalVolume: number) => void;
  toggleMuted: () => void;
  resetStore: () => void;
};

export type GlobalVolumeStoreProps = States & Actions;

export const useGlobalVolumeStore = create<GlobalVolumeStoreProps>((set) => ({
  globalVolume: 1,
  resetStore: () => {
    set(() => ({ globalVolume: 1, volumeBeforeMute: 1 }));
  },
  setGlobalVolume: (newGlobalVolume: number) => {
    set(() => ({ globalVolume: newGlobalVolume }));
  },
  toggleMuted: () => {
    set(({ globalVolume, volumeBeforeMute }) =>
      globalVolume > 0
        ? { globalVolume: 0, volumeBeforeMute: globalVolume }
        : { globalVolume: volumeBeforeMute }
    );
  },
  volumeBeforeMute: 1,
}));
