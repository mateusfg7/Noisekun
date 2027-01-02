import { create } from "zustand";
import { persist } from "zustand/middleware";

import { randomString } from "~/utils/random-string";

export const DEFAULT_PLAYLIST_MINUTES = 30;
export const MAX_PLAYLIST_MINUTES = 999;

export type PlaylistItem = {
  /** Its own id, as a combo can be in the playlist more than once. */
  id: string;
  comboId: string;
  minutes: number;
};

/** The item that is playing. It isn't saved, so a reload stops the playlist. */
type Current = {
  /** When the next item starts, as a timestamp. */
  endsAt: number;
  id: string;
};

type States = {
  current: Current | null;
  isLooping: boolean;
  isShuffling: boolean;
  items: PlaylistItem[];
  /** Items played in this round, so shuffle plays each one once. */
  playedIds: string[];
};

type Actions = {
  addItem: (comboId: string) => void;
  /** Stops following the playlist, leaving the sounds as they are. */
  leave: () => void;
  moveItemUp: (id: string) => void;
  setCurrent: (current: Current, playedIds: string[]) => void;
  setItems: (items: PlaylistItem[]) => void;
  setLooping: (isLooping: boolean) => void;
  setMinutes: (id: string, minutes: number) => void;
  setShuffling: (isShuffling: boolean) => void;
};

export type PlaylistStoreProps = States & Actions;

export const usePlaylistStore = create<PlaylistStoreProps>()(
  persist(
    (set) => ({
      addItem: (comboId) => {
        set(({ items }) => ({
          items: [
            ...items,
            { id: randomString(6), minutes: DEFAULT_PLAYLIST_MINUTES, comboId },
          ],
        }));
      },
      current: null,
      isLooping: false,
      isShuffling: false,
      items: [],
      leave: () => {
        set({ current: null, playedIds: [] });
      },
      moveItemUp: (id) => {
        set(({ items }) => {
          const index = items.findIndex((item) => item.id === id);

          if (index < 1) {
            return {};
          }

          return {
            items: [
              ...items.slice(0, index - 1),
              items[index],
              items[index - 1],
              ...items.slice(index + 1),
            ],
          };
        });
      },
      playedIds: [],
      setCurrent: (current, playedIds) => {
        set({ current, playedIds });
      },
      setItems: (items) => {
        set({ items });
      },
      setLooping: (isLooping) => {
        set({ isLooping });
      },
      setMinutes: (id, minutes) => {
        set(({ items }) => ({
          items: items.map((item) =>
            item.id === id ? { ...item, minutes } : item
          ),
        }));
      },
      setShuffling: (isShuffling) => {
        set({ isShuffling });
      },
    }),
    {
      name: "playlist-store",
      partialize: ({ isLooping, isShuffling, items }) => ({
        isLooping,
        isShuffling,
        items,
      }),
      version: 1,
    }
  )
);
