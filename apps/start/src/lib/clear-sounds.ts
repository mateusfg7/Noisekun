import { usePlaylistStore } from "~/stores/playlist-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";

import { stopSounds } from "./play-combo";

/**
 * Turns every sound off and leaves the playlist. Returns a function that brings
 * both back as they were.
 */
export function clearSounds() {
  const { current, leave, playedIds } = usePlaylistStore.getState();

  const clearedVolumes = new Map(
    useSoundsStateStore
      .getState()
      .sounds.flatMap((sound) =>
        sound.active ? [[sound.id, sound.volume] as const] : []
      )
  );

  leave();
  stopSounds();

  return () => {
    const { items, setCurrent } = usePlaylistStore.getState();
    const { bulkUpdate, sounds } = useSoundsStateStore.getState();

    // Its item may have been removed from the playlist in the meantime.
    if (current && items.some((item) => item.id === current.id)) {
      setCurrent(current, playedIds);
    } else {
      leave();
    }

    bulkUpdate(
      sounds.map((sound) => ({
        ...sound,
        active: clearedVolumes.has(sound.id),
        volume: clearedVolumes.get(sound.id) ?? sound.volume,
      }))
    );
  };
}
