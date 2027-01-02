import { Button } from "@noisekun/ui/components/button";
import { PauseIcon, PlayIcon, RotateCwIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useIsClient } from "~/hooks/use-is-client";
import { useMessages } from "~/hooks/use-locale";
import { PomodoroStatus, usePomodoroStore } from "~/stores/pomodoro-store";
import { padZero } from "~/utils/pad-zero";

import { ConfigModal } from "./config-modal";
import { FinishModal } from "./finish-modal";

const STORAGE_KEY = "default-timer-minutes";
const DEFAULT_MINUTES = 25;
const MAX_MINUTES = 99;

const toTotalSeconds = (minutes: number) => Math.min(minutes, MAX_MINUTES) * 60;

const getEndTime = (totalSeconds: number) => Date.now() + totalSeconds * 1000;

const getMinutes = (totalSeconds: number) =>
  padZero(Math.floor(totalSeconds / 60));

const getRemainderSeconds = (totalSeconds: number) =>
  padZero(totalSeconds % 60);

export function Pomodoro() {
  const messages = useMessages();

  const setPomodoroStatus = usePomodoroStore(
    (state) => state.setPomodoroStatus
  );

  // The saved duration lives in localStorage, which the server can't read:
  // show a placeholder until hydration, then read it during render.
  const isClient = useIsClient();
  const isLoadingStorage = !isClient;

  const storedMinutes = isClient
    ? Number(localStorage.getItem(STORAGE_KEY))
    : 0;

  // `null` means "not set yet": fall back to the stored/default duration.
  const [customTimeInSec, setCustomTimeInSec] = useState<number | null>(null);

  const [remainingOverride, setRemainingOverride] = useState<number | null>(
    null
  );

  // When the running timer ends, as a timestamp. `null` while it isn't running.
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const isTicking = endsAt !== null;

  const [isRinging, setIsRinging] = useState(false);

  const defaultTimeInSec =
    customTimeInSec ?? toTotalSeconds(storedMinutes || DEFAULT_MINUTES);

  const remainingTime = remainingOverride ?? defaultTimeInSec;

  const alarmRef = useRef<HTMLAudioElement>(null);

  const stopAlarm = () => {
    alarmRef.current?.pause();
    setIsRinging(false);
  };

  function setMinutes(minutes: number) {
    const nextTotalSeconds = toTotalSeconds(minutes);

    setCustomTimeInSec(nextTotalSeconds);
    setRemainingOverride(null);
    localStorage.setItem(STORAGE_KEY, String(nextTotalSeconds / 60));

    if (isTicking) {
      setEndsAt(getEndTime(nextTotalSeconds));
    }

    setPomodoroStatus(PomodoroStatus.idle);

    if (isRinging) {
      stopAlarm();
    }
  }

  const resetTimer = () => {
    setRemainingOverride(null);

    if (isTicking) {
      setEndsAt(getEndTime(defaultTimeInSec));
    }

    setPomodoroStatus(PomodoroStatus.idle);

    if (isRinging) {
      stopAlarm();
    }
  };

  const handleToggle = () => {
    if (isTicking) {
      setEndsAt(null);
      setPomodoroStatus(PomodoroStatus.stopped);
    } else {
      // A finished timer starts over.
      const seconds = remainingTime || defaultTimeInSec;

      setRemainingOverride(seconds);
      setEndsAt(getEndTime(seconds));
      setPomodoroStatus(PomodoroStatus.ticking);
    }

    if (isRinging) {
      stopAlarm();
    }
  };

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if (endsAt !== null) {
      // Browsers slow down timers in background tabs, so read the time left
      // from the clock instead of counting ticks.
      intervalId = setInterval(() => {
        const secondsLeft = Math.round((endsAt - Date.now()) / 1000);
        setRemainingOverride(Math.max(secondsLeft, 1));
      }, 1000);

      // Has its own timeout because a hidden tab may only run the interval
      // once a minute.
      timeoutId = setTimeout(() => {
        setRemainingOverride(0);
        setEndsAt(null);
        setPomodoroStatus(PomodoroStatus.stopped);
        setIsRinging(true);
        // Playback can be refused; the modal still opens then.
        alarmRef.current?.play().catch(() => null);
      }, endsAt - Date.now());
    }

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [endsAt, setPomodoroStatus]);

  return (
    <div className="flex items-center gap-2 leading-none">
      <audio loop preload="auto" ref={alarmRef}>
        <source src="/sounds/alarm.ogg" type="audio/ogg" />
        <track kind="captions" />
      </audio>

      <Button
        data-umami-event="Reset pomodoro timer"
        disabled={isLoadingStorage}
        onClick={resetTimer}
        title={messages.pomodoro.resetTimer}
        size="icon-pill"
        variant="secondary"
      >
        <RotateCwIcon />
      </Button>

      <ConfigModal
        displayMinutes={isLoadingStorage ? "-" : getMinutes(remainingTime)}
        displaySeconds={
          isLoadingStorage ? "-" : getRemainderSeconds(remainingTime)
        }
        isLoading={isLoadingStorage}
        isRinging={isRinging}
        minutes={getMinutes(defaultTimeInSec)}
        setMinutes={setMinutes}
      />

      <Button
        data-umami-event="Play/pause pomodoro timer"
        disabled={isLoadingStorage}
        onClick={handleToggle}
        title={messages.pomodoro.toggleTimer}
        size="icon-pill"
        variant="secondary"
      >
        {isTicking ? <PauseIcon /> : <PlayIcon />}
      </Button>

      <FinishModal
        isOpen={isRinging}
        onRestart={handleToggle}
        onStop={resetTimer}
      />
    </div>
  );
}
