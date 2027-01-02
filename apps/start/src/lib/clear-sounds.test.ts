import { beforeEach, describe, expect, it } from "vitest";

import { usePlaylistStore } from "~/stores/playlist-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { createSound, getActiveSounds, setSounds } from "~/test/helpers";

import { clearSounds } from "./clear-sounds";

const current = { endsAt: 5000, id: "item" };

describe(clearSounds, () => {
  beforeEach(() => {
    setSounds([
      createSound("rain", { active: true, volume: 0.4 }),
      createSound("wind", { active: true, volume: 0.7 }),
      createSound("fire"),
    ]);
  });

  it("turns every sound off", () => {
    clearSounds();

    expect(getActiveSounds()).toStrictEqual([]);
  });

  it("brings back the exact mix", () => {
    const undo = clearSounds();
    const { setSound } = useSoundsStateStore.getState();

    setSound(createSound("fire", { active: true }));
    setSound(createSound("rain", { volume: 1 }));
    undo();

    expect(getActiveSounds()).toStrictEqual(["rain:0.4", "wind:0.7"]);
  });

  it("resumes the playlist", () => {
    usePlaylistStore.setState({
      current,
      items: [{ comboId: "combo", id: "item", minutes: 30 }],
      playedIds: ["item"],
    });

    const undo = clearSounds();

    expect(usePlaylistStore.getState().current).toBeNull();

    undo();

    expect(usePlaylistStore.getState()).toMatchObject({
      current,
      playedIds: ["item"],
    });
  });

  it("doesn't resume a playlist item that was removed", () => {
    usePlaylistStore.setState({
      current,
      items: [{ comboId: "combo", id: "item", minutes: 30 }],
    });

    const undo = clearSounds();
    usePlaylistStore.getState().setItems([]);
    undo();

    expect(usePlaylistStore.getState().current).toBeNull();
    expect(getActiveSounds()).toStrictEqual(["rain:0.4", "wind:0.7"]);
  });
});
