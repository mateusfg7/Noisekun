import { useComboStore } from "~/stores/combo-store";
import { usePlaylistStore } from "~/stores/playlist-store";
import type { PlaylistItem } from "~/stores/playlist-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";

import { playCombo, stopSounds } from "./play-combo";

const CROSSFADE_MS = 4000;

const findCombo = (comboId: string) =>
  useComboStore.getState().combos.find((combo) => combo.id === comboId);

/** The item to play after the current one, or the first one if none is. */
function pickNext(items: PlaylistItem[]): PlaylistItem | undefined {
  const { current, isLooping, isShuffling, playedIds } =
    usePlaylistStore.getState();

  if (!isShuffling) {
    const index = items.findIndex((item) => item.id === current?.id);

    return items[index + 1] ?? (isLooping ? items[0] : undefined);
  }

  const played = new Set(playedIds);
  let candidates = items.filter((item) => !played.has(item.id));

  if (candidates.length === 0 && isLooping) {
    // Start a new round, without playing the same item twice in a row.
    const others = items.filter((item) => item.id !== current?.id);
    candidates = others.length > 0 ? others : items;
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function playPlaylistItem(id: string) {
  const { items, playedIds, setCurrent } = usePlaylistStore.getState();

  const item = items.find((other) => other.id === id);
  const combo = item && findCombo(item.comboId);

  if (!combo) {
    return;
  }

  const played = new Set(playedIds);
  const isRoundOver = items.every((other) => played.has(other.id));

  setCurrent({ endsAt: Date.now() + item.minutes * 60 * 1000, id }, [
    ...(isRoundOver ? [] : playedIds),
    id,
  ]);

  playCombo(combo, CROSSFADE_MS);
}

export function stopPlaylist() {
  usePlaylistStore.getState().leave();
  stopSounds();
}

/** Starts the playlist, or moves on to its next item. Stops after the last. */
export function playNextPlaylistItem() {
  const next = pickNext(usePlaylistStore.getState().items);

  if (next) {
    playPlaylistItem(next.id);
  } else {
    usePlaylistStore.getState().leave();
    stopSounds(CROSSFADE_MS);
  }
}

/** Runs when the time of the current item is over. */
export function finishPlaylistItem() {
  const { sounds } = useSoundsStateStore.getState();

  // Don't break the silence if every sound was turned off by hand.
  if (sounds.some((sound) => sound.active)) {
    playNextPlaylistItem();
  } else {
    usePlaylistStore.getState().leave();
  }
}

function removeItems(shouldRemove: (item: PlaylistItem) => boolean) {
  const { current, items, setItems } = usePlaylistStore.getState();

  const currentItem = items.find((item) => item.id === current?.id);

  if (currentItem && shouldRemove(currentItem)) {
    // Keep the current item in the list, as the next one depends on its place.
    const next = pickNext(
      items.filter((item) => item === currentItem || !shouldRemove(item))
    );

    if (next && next !== currentItem) {
      playPlaylistItem(next.id);
    } else {
      stopPlaylist();
    }
  }

  setItems(items.filter((item) => !shouldRemove(item)));
}

/** Removes an item. If it's playing, the playlist moves on to the next one. */
export function removePlaylistItem(id: string) {
  removeItems((item) => item.id === id);
}

/** Deletes a saved combo, along with its items in the playlist. */
export function deleteCombo(comboId: string) {
  removeItems((item) => item.comboId === comboId);
  useComboStore.getState().deleteCombo(comboId);
}
