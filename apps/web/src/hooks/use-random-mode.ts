import { useEffect } from "react";

import { useGlobalRandomModeStore } from "~/stores/random-mode-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { calculateVolumeSteps } from "~/utils/calculate-volume-steps";

type Options = {
  updateIntervalInMs: number;
  updateSteps: number;
  updateTransitionTimeInMs: number;
};

/** Starts drifting the volumes and returns a function that stops it. */
function startRandomMode({
  updateIntervalInMs,
  updateSteps,
  updateTransitionTimeInMs,
}: Options) {
  let timeouts: ReturnType<typeof setTimeout>[] = [];

  const stepDuration = updateTransitionTimeInMs / updateSteps;

  function clearAllTimeouts() {
    for (const timeoutId of timeouts) {
      clearTimeout(timeoutId);
    }

    timeouts = [];
  }

  function setVolumeStep(
    soundId: string,
    volumeSteps: number[],
    index: number
  ) {
    if (index >= volumeSteps.length) {
      return;
    }

    // Read the most recent value: the sound may have changed since the last
    // step.
    const { setSound, sounds } = useSoundsStateStore.getState();
    const currentSound = sounds.find((sound) => sound.id === soundId);

    if (currentSound?.active !== true) {
      return;
    }

    setSound({ ...currentSound, volume: volumeSteps[index] });

    // Only queue the next step once this one is applied.
    timeouts.push(
      setTimeout(() => {
        setVolumeStep(soundId, volumeSteps, index + 1);
      }, stepDuration)
    );
  }

  function randomizeVolumes() {
    clearAllTimeouts();

    const { sounds } = useSoundsStateStore.getState();

    for (const sound of sounds) {
      if (sound.active) {
        setVolumeStep(
          sound.id,
          calculateVolumeSteps(sound.volume, Math.random(), updateSteps),
          0
        );
      }
    }
  }

  const intervalId = setInterval(randomizeVolumes, updateIntervalInMs);

  return () => {
    clearInterval(intervalId);
    clearAllTimeouts();
  };
}

/**
 * Drifts the volume of the active sounds while random mode is on. Call it once
 * per page: the header and the phone bar both render a toggle, and each extra
 * call would start its own interval.
 */
export function useRandomMode() {
  const randomMode = useGlobalRandomModeStore((state) => state.randomMode);
  const updateSteps = useGlobalRandomModeStore((state) => state.updateSteps);

  const updateIntervalInMs = useGlobalRandomModeStore(
    (state) => state.updateIntervalInMs
  );

  const updateTransitionTimeInMs = useGlobalRandomModeStore(
    (state) => state.updateTransitionTimeInMs
  );

  useEffect(
    () =>
      randomMode
        ? startRandomMode({
            updateIntervalInMs,
            updateSteps,
            updateTransitionTimeInMs,
          })
        : undefined,
    [randomMode, updateIntervalInMs, updateSteps, updateTransitionTimeInMs]
  );
}
