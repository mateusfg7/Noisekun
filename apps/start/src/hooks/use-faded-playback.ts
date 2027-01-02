import { useEffect, useRef } from "react";
import type { RefObject } from "react";

import { AudioFader } from "~/lib/audio-fader";
import { SeamlessLoop } from "~/lib/seamless-loop";
import type { Crossfade } from "~/stores/sounds-state-store";

const FADE_IN_MS = 1000;
const FADE_OUT_MS = 300;
const MUTE_FADE_MS = 500;

type Playback = {
  /** A new one makes the changes that came with it fade slowly. */
  crossfade: Crossfade | null;
  /** Whether the sound should be audible: active and allowed to autoplay. */
  shouldPlay: boolean;
  /** Volume to play at, already scaled by the global volume. */
  volume: number;
  /** Silenced without stopping, e.g. while the pomodoro is paused. */
  muted: boolean;
};

/**
 * Drives an audio element from the sound's state: it fades in when the sound
 * starts, fades out and pauses when it stops, and fades on mute changes.
 * Volume changes from the sliders apply right away, while the ones that come
 * with a crossfade are blended in. It loops without a gap.
 */
export function useFadedPlayback(
  audioRef: RefObject<HTMLAudioElement | null>,
  { crossfade, shouldPlay, volume, muted }: Playback
) {
  const playerRef = useRef<{ fader: AudioFader; loop: SeamlessLoop } | null>(
    null
  );

  const previousRef = useRef({ crossfade, muted, shouldPlay });

  const target = muted ? 0 : volume;

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (!playerRef.current) {
      const newLoop = new SeamlessLoop(audio);
      playerRef.current = { fader: new AudioFader(newLoop), loop: newLoop };
    }

    const { fader, loop } = playerRef.current;

    const previous = previousRef.current;
    previousRef.current = { crossfade, muted, shouldPlay };

    const crossfadeMs =
      crossfade === previous.crossfade ? undefined : crossfade?.durationMs;

    if (shouldPlay !== previous.shouldPlay) {
      if (shouldPlay) {
        // A sound toggled back on mid fade-out ramps up from where it is.
        if (loop.paused) {
          fader.setVolume(0);
        }

        // Autoplay can still be refused; the sound then stays silent.
        loop.play().catch(() => null);
        fader.fadeTo(target, crossfadeMs ?? FADE_IN_MS);
      } else {
        fader.fadeTo(0, crossfadeMs ?? FADE_OUT_MS, () => {
          loop.pause();
        });
      }

      return;
    }

    if (!shouldPlay) {
      // Stopping by hand cuts a slow fade-out short.
      if (crossfade !== previous.crossfade && fader.isFading) {
        fader.fadeTo(0, crossfadeMs ?? FADE_OUT_MS, () => {
          loop.pause();
        });
      }

      return;
    }

    if (muted !== previous.muted) {
      fader.fadeTo(target, MUTE_FADE_MS);
    } else if (crossfadeMs !== undefined) {
      fader.fadeTo(target, crossfadeMs);
    } else if (fader.isFading) {
      fader.retarget(target);
    } else {
      fader.setVolume(target);
    }
  }, [audioRef, crossfade, muted, shouldPlay, target]);

  useEffect(
    () => () => {
      playerRef.current?.fader.cancel();
      playerRef.current?.loop.dispose();
      playerRef.current = null;
    },
    []
  );
}
