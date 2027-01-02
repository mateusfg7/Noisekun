import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AudioFader } from "./audio-fader";

describe(AudioFader, () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("ramps the volume and then runs the callback", () => {
    const audio = { volume: 0 };
    const onComplete = vi.fn<() => void>();

    new AudioFader(audio).fadeTo(1, 1000, onComplete);
    vi.advanceTimersByTime(500);

    expect(audio.volume).toBeCloseTo(0.5, 1);
    expect(onComplete).not.toHaveBeenCalled();

    vi.advanceTimersByTime(600);

    expect(audio.volume).toBe(1);
    expect(onComplete).toHaveBeenCalledOnce();
  });

  it("drops the callback of a fade that is replaced", () => {
    const audio = { volume: 1 };
    const onComplete = vi.fn<() => void>();
    const fader = new AudioFader(audio);

    fader.fadeTo(0, 1000, onComplete);
    vi.advanceTimersByTime(500);
    fader.fadeTo(1, 1000);
    vi.advanceTimersByTime(2000);

    expect(audio.volume).toBe(1);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("lands on the new volume when retargeted", () => {
    const audio = { volume: 0 };
    const fader = new AudioFader(audio);

    fader.fadeTo(1, 1000);
    vi.advanceTimersByTime(500);
    fader.retarget(0.4);
    vi.advanceTimersByTime(600);

    expect(audio.volume).toBe(0.4);
    expect(fader.isFading).toBe(false);
  });

  it("keeps the volume between 0 and 1", () => {
    const audio = { volume: 0 };
    const fader = new AudioFader(audio);

    fader.setVolume(3);

    expect(audio.volume).toBe(1);

    fader.setVolume(-1);

    expect(audio.volume).toBe(0);
  });
});
