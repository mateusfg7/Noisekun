// Smoothstep: eases in and out so fades start and land without an audible step.
function ease(progress: number) {
  return progress * progress * (3 - 2 * progress);
}

function clampVolume(volume: number) {
  return Math.min(1, Math.max(0, volume));
}

const STEP_MS = 16;

type Fade = {
  intervalId: ReturnType<typeof setInterval>;
  to: number;
};

type FadeTarget = {
  volume: number;
};

/**
 * Ramps the volume of a sound over time. Only one fade runs at a time: starting
 * a new fade, or setting the volume directly, cancels the running one.
 *
 * It steps with an interval because animation frames stop in hidden tabs, where
 * sounds still have to fade, e.g. when the pomodoro ends.
 */
export class AudioFader {
  private readonly audio: FadeTarget;
  private fade: Fade | null = null;

  constructor(audio: FadeTarget) {
    this.audio = audio;
  }

  get isFading() {
    return this.fade !== null;
  }

  /** `onComplete` runs only when the fade finishes, never when it's cancelled. */
  fadeTo(to: number, durationMs: number, onComplete?: () => void) {
    this.cancel();

    const from = this.audio.volume;
    const start = performance.now();

    const step = () => {
      const { fade } = this;

      if (!fade) {
        return;
      }

      const progress = Math.min((performance.now() - start) / durationMs, 1);
      this.audio.volume = clampVolume(from + (fade.to - from) * ease(progress));

      if (progress < 1) {
        return;
      }

      this.cancel();
      onComplete?.();
    };

    this.fade = { intervalId: setInterval(step, STEP_MS), to };
  }

  /** Moves the end point of the running fade, so it lands on a new volume. */
  retarget(to: number) {
    if (this.fade) {
      this.fade.to = to;
    }
  }

  setVolume(volume: number) {
    this.cancel();
    this.audio.volume = clampVolume(volume);
  }

  cancel() {
    if (!this.fade) {
      return;
    }

    clearInterval(this.fade.intervalId);
    this.fade = null;
  }
}
