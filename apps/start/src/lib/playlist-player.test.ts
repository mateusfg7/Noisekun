import { beforeEach, describe, expect, it, vi } from "vitest";

import { useComboStore } from "~/stores/combo-store";
import { usePlaylistStore } from "~/stores/playlist-store";
import {
  createCombo,
  createSound,
  getActiveSounds,
  setSounds,
} from "~/test/helpers";

import {
  deleteCombo,
  finishPlaylistItem,
  playNextPlaylistItem,
  playPlaylistItem,
  removePlaylistItem,
} from "./playlist-player";

const getCurrentId = () => usePlaylistStore.getState().current?.id;

describe("playlist player", () => {
  beforeEach(() => {
    setSounds([
      createSound("rain"),
      createSound("wind"),
      createSound("fire", { active: true }),
    ]);

    useComboStore.setState({
      combos: [createCombo("a", "rain"), createCombo("b", "wind")],
    });

    usePlaylistStore.setState({
      items: [
        { comboId: "a", id: "first", minutes: 10 },
        { comboId: "b", id: "second", minutes: 20 },
      ],
    });
  });

  it("replaces the sounds with the combo's", () => {
    vi.spyOn(Date, "now").mockReturnValue(1000);
    playPlaylistItem("first");

    expect(getActiveSounds()).toStrictEqual(["rain:0.5"]);
    expect(usePlaylistStore.getState().current).toStrictEqual({
      endsAt: 601_000,
      id: "first",
    });
  });

  it("plays the items in order and then stops", () => {
    playNextPlaylistItem();

    expect(getCurrentId()).toBe("first");

    playNextPlaylistItem();

    expect(getCurrentId()).toBe("second");

    playNextPlaylistItem();

    expect(getCurrentId()).toBeUndefined();
    expect(getActiveSounds()).toStrictEqual([]);
  });

  it("starts over when looping", () => {
    usePlaylistStore.getState().setLooping(true);
    playPlaylistItem("second");
    playNextPlaylistItem();

    expect(getCurrentId()).toBe("first");
  });

  it("plays each item once when shuffling", () => {
    usePlaylistStore.getState().setShuffling(true);

    playNextPlaylistItem();
    const first = getCurrentId();
    playNextPlaylistItem();
    const second = getCurrentId();
    playNextPlaylistItem();

    expect(new Set([first, second])).toStrictEqual(
      new Set(["first", "second"])
    );
    expect(getCurrentId()).toBeUndefined();
  });

  it("doesn't break the silence when every sound was turned off", () => {
    playPlaylistItem("first");
    setSounds([createSound("rain")]);
    finishPlaylistItem();

    expect(getCurrentId()).toBeUndefined();
    expect(getActiveSounds()).toStrictEqual([]);
  });

  it("moves on when the item that is playing is removed", () => {
    playPlaylistItem("first");
    removePlaylistItem("first");

    expect(getCurrentId()).toBe("second");
    expect(usePlaylistStore.getState().items).toHaveLength(1);
  });

  it("removes a deleted combo from the playlist", () => {
    deleteCombo("a");

    expect(useComboStore.getState().combos.map(({ id }) => id)).toStrictEqual([
      "b",
    ]);

    expect(usePlaylistStore.getState().items.map(({ id }) => id)).toStrictEqual(
      ["second"]
    );
  });
});
