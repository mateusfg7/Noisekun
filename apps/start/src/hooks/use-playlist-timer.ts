import { useEffect } from "react";

import { finishPlaylistItem } from "~/lib/playlist-player";
import { usePlaylistStore } from "~/stores/playlist-store";

/** Moves the playlist on when an item's time is over. Call it once per page. */
export function usePlaylistTimer() {
  const current = usePlaylistStore((state) => state.current);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if (current) {
      timeoutId = setTimeout(finishPlaylistItem, current.endsAt - Date.now());
    }

    return () => {
      clearTimeout(timeoutId);
    };
  }, [current]);
}
