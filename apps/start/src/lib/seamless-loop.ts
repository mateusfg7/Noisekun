const CROSSFADE_SECONDS = 2;
const STEP_MS = 16;

// iOS ignores volume changes from scripts, and always reports full volume.
function canSetVolume() {
  const probe = new Audio();
  probe.volume = 0.5;

  return probe.volume === 0.5;
}

type Crossfade = {
  durationMs: number;
  intervalId: ReturnType<typeof setInterval>;
  outgoing: HTMLAudioElement;
  startedAt: number;
};

function getProgress({ durationMs, startedAt }: Crossfade) {
  return durationMs > 0
    ? Math.min((performance.now() - startedAt) / durationMs, 1)
    : 1;
}

// False while the duration is unknown.
const isNearEnd = ({ currentTime, duration }: HTMLAudioElement) =>
  duration - currentTime <= CROSSFADE_SECONDS;

const canPlayNow = ({ readyState }: HTMLAudioElement) =>
  readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;

/**
 * Loops an audio element without the short gap browsers leave when `loop`
 * starts the file over. Near the end, a second element starts from the
 * beginning and the two crossfade, swapping roles on every pass.
 *
 * Both elements keep `loop` on, so if the second one can't start in time the
 * sound still repeats, just with the gap. That is also what happens on iOS,
 * where the volume can't be changed.
 */
export class SeamlessLoop {
  private readonly listeners = new AbortController();
  private current: HTMLAudioElement;
  private spare: HTMLAudioElement | null = null;
  private crossfade: Crossfade | null = null;
  private isStartingSpare = false;
  private level: number;

  constructor(audio: HTMLAudioElement) {
    this.current = audio;
    this.level = audio.volume;
    this.watchForEnd(audio);
  }

  get paused() {
    return this.current.paused;
  }

  get volume() {
    return this.level;
  }

  set volume(volume: number) {
    this.level = volume;
    this.applyVolume();
  }

  async play() {
    // Created on the first play, so sounds nobody turns on load only once.
    if (!this.spare && canSetVolume()) {
      this.spare = this.createSpare();
    }

    await this.current.play();
  }

  pause() {
    this.finishCrossfade();
    this.current.pause();
  }

  /** Stops the sound for good. */
  dispose() {
    this.listeners.abort();
    this.pause();
    this.spare?.pause();
  }

  private createSpare() {
    const spare = new Audio();
    spare.loop = true;
    spare.preload = "auto";
    spare.crossOrigin = this.current.crossOrigin;
    spare.src = this.current.currentSrc;
    this.watchForEnd(spare);

    return spare;
  }

  // `timeupdate` keeps firing in background tabs.
  private watchForEnd(audio: HTMLAudioElement) {
    audio.addEventListener(
      "timeupdate",
      () => {
        if (audio === this.current) {
          void this.crossfadeNearEnd();
        }
      },
      { signal: this.listeners.signal }
    );
  }

  private async crossfadeNearEnd() {
    const { current, spare } = this;
    const isBusy = this.crossfade !== null || this.isStartingSpare;

    if (!spare || isBusy || current.paused) {
      return;
    }

    if (!isNearEnd(current) || !canPlayNow(spare)) {
      return;
    }

    this.isStartingSpare = true;
    spare.volume = 0;

    try {
      await spare.play();
    } catch {
      // Refused: the current element loops by itself.
      return;
    } finally {
      this.isStartingSpare = false;
    }

    // The sound may have been stopped while the spare was starting.
    if (current.paused) {
      spare.pause();
      spare.currentTime = 0;

      return;
    }

    // Capped in case the current element started over in the meantime.
    const secondsLeft = Math.min(
      current.duration - current.currentTime,
      CROSSFADE_SECONDS
    );

    this.current = spare;
    this.spare = current;

    this.crossfade = {
      durationMs: secondsLeft * 1000,
      intervalId: setInterval(() => {
        this.stepCrossfade();
      }, STEP_MS),
      outgoing: current,
      startedAt: performance.now(),
    };
  }

  private stepCrossfade() {
    if (this.crossfade && getProgress(this.crossfade) >= 1) {
      this.finishCrossfade();
    } else {
      this.applyVolume();
    }
  }

  private finishCrossfade() {
    if (!this.crossfade) {
      return;
    }

    const { intervalId, outgoing } = this.crossfade;

    clearInterval(intervalId);
    this.crossfade = null;

    outgoing.pause();
    outgoing.currentTime = 0;
    this.applyVolume();
  }

  private applyVolume() {
    if (!this.crossfade) {
      this.current.volume = this.level;

      return;
    }

    // Equal power: a linear crossfade would dip in the middle.
    const angle = (getProgress(this.crossfade) * Math.PI) / 2;

    this.current.volume = this.level * Math.sin(angle);
    this.crossfade.outgoing.volume = this.level * Math.max(Math.cos(angle), 0);
  }
}
