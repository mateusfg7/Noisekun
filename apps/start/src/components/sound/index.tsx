import type React from "react";
import { useEffect, useRef, useState } from "react";
import { useDeepCompareEffect, useMount } from "react-use";

import type { Sound } from "~/data/sounds";
import { useFadedPlayback } from "~/hooks/use-faded-playback";
import { useMessages } from "~/hooks/use-locale";
import { useQueryState } from "~/hooks/use-query-state";
import { en } from "~/i18n/en";
import { playIcon } from "~/lib/play-icon";
import { useGlobalVolumeStore } from "~/stores/global-volume-store";
import { PomodoroStatus, usePomodoroStore } from "~/stores/pomodoro-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import type { SoundState } from "~/stores/sounds-state-store";
import { useUserInteractionStore } from "~/stores/user-interaction-store";

import { VolumeController } from "./volume-controller";

type SoundButtonProps = {
  sound: Sound;
};

export const SoundButton: React.FC<SoundButtonProps> = ({ sound }) => {
  const messages = useMessages();
  const title = messages.sounds[sound.id];

  const globalVolume = useGlobalVolumeStore((state) => state.globalVolume);
  const pomodoroStatus = usePomodoroStore((state) => state.pomodoroStatus);
  const soundsStore = useSoundsStateStore((state) => state.sounds);
  const getSoundState = useSoundsStateStore((state) => state.getSound);
  const setSoundState = useSoundsStateStore((state) => state.setSound);

  const userHasInteracted = useUserInteractionStore(
    (state) => state.userHasInteracted
  );

  const [querySounds, setQuerySounds] = useQueryState("sounds");

  const [localSoundState, setLocalSoundState] = useState<SoundState>({
    active: false,
    id: sound.id,
    loaded: false,
    volume: 1,
  });

  const soundRef = useRef<HTMLAudioElement>(null);
  const isTouchRef = useRef(false);

  const storedSound = useSoundsStateStore((state) =>
    state.sounds.find((item) => item.id === sound.id)
  );

  const crossfade = useSoundsStateStore((state) => state.crossfade);

  useFadedPlayback(soundRef, {
    crossfade,
    // Mute active sounds while the pomodoro is paused.
    muted: pomodoroStatus === PomodoroStatus.stopped,
    shouldPlay: userHasInteracted && Boolean(storedSound?.active),
    volume: (storedSound?.volume ?? 1) * globalVolume,
  });

  // Seed this sound's state once on load, from the persisted store and the
  // shared-link query (`?sounds=id,volume;...`), which wins when present.
  useMount(() => {
    const soundState = getSoundState(sound.id);

    let initialState: SoundState = {
      active: false,
      id: sound.id,
      loaded: false,
      volume: 1,
    };

    if (soundState) {
      initialState = {
        ...soundState,
        active: false,
        loaded: false,
      };
    }

    if (querySounds.length) {
      for (const item of decodeURIComponent(querySounds).split(";")) {
        const [id, volume] = item.split(",");

        if (id === sound.id) {
          initialState = {
            active: true,
            loaded: false,
            volume: Number(volume),
            id,
          };
        }
      }
    }

    setSoundState(initialState);
    setLocalSoundState(initialState);
    soundRef.current?.load();
  });

  // A sound that couldn't load offline tries again once there's a connection.
  useEffect(() => {
    const retry = () => {
      if (soundRef.current && !localSoundState.loaded) {
        soundRef.current.crossOrigin = "anonymous";
        soundRef.current.load();
      }
    };

    window.addEventListener("online", retry);

    return () => {
      window.removeEventListener("online", retry);
    };
  }, [localSoundState.loaded]);

  // The service worker can only save sounds requested with CORS. If the CDN
  // doesn't allow it, play the sound without saving it.
  const loadWithoutCors = () => {
    const audio = soundRef.current;

    if (audio && audio.crossOrigin !== null) {
      audio.crossOrigin = null;
      audio.load();
    }
  };

  const mountQueryParams = () => {
    const activeSounds = soundsStore
      .flatMap((item) => (item.active ? [`${item.id},${item.volume}`] : []))
      .join(";");

    setQuerySounds(activeSounds);
  };

  // https://github.com/mateusfg7/Noisekun/issues/608#issuecomment-1874096664
  useDeepCompareEffect(() => {
    const soundState = getSoundState(sound.id);

    if (!soundState) {
      return;
    }

    setLocalSoundState(soundState);
    mountQueryParams();
  }, [soundsStore, userHasInteracted]);

  const Icon = sound.icon;

  const isActive =
    localSoundState.active && localSoundState.loaded && userHasInteracted;

  return (
    // oxlint-disable-next-line github/a11y-no-title-attribute -- the tooltip names the icon on hover; the button has its own aria-label
    <div className="flex w-24 flex-col items-center" title={title}>
      <audio
        crossOrigin="anonymous"
        loop
        onCanPlay={() => {
          // Also fires each time the sound starts over.
          if (!localSoundState.loaded) {
            setSoundState({ ...localSoundState, loaded: true });
          }
        }}
        preload="auto"
        ref={soundRef}
      >
        <source
          onError={loadWithoutCors}
          // The query skips copies cached before the CDN sent CORS headers.
          src={`${sound.file.url}?cors`}
          type={sound.file.type}
        />
        <track kind="captions" />
      </audio>
      <button
        aria-label={title}
        aria-pressed={isActive}
        className="text-foreground/70 data-[loaded='false']:animate-loading data-[loaded='true']:animate-loaded active:bg-foreground/10 data-[active='true']:bg-foreground/10 data-[active='true']:text-foreground data-[active='true']:ring-foreground/25 data-[loaded='true']:md:hover:bg-foreground/5 data-[loaded='true']:md:hover:text-foreground focus-visible:ring-foreground transition-tile flex aspect-square w-full cursor-wait items-center justify-center overflow-hidden rounded-md ring-1 ring-transparent outline-none focus-visible:ring-2 data-[loaded='true']:cursor-pointer motion-safe:enabled:active:scale-97"
        data-active={isActive}
        data-loaded={localSoundState.loaded}
        // Events keep the English name, so languages are counted together.
        data-umami-event={en.sounds[sound.id]}
        disabled={!localSoundState.loaded}
        onClick={(event) => {
          // Touch has no hover, so the icon plays when a tap turns it on.
          if (isTouchRef.current && !localSoundState.active) {
            void playIcon(event.currentTarget);
          }

          setSoundState({
            ...localSoundState,
            active: !localSoundState.active,
          });
        }}
        onPointerDown={(event) => {
          isTouchRef.current = event.pointerType === "touch";
        }}
        onPointerEnter={(event) => {
          // A tap also fires this, but it plays the icon on click instead.
          if (event.pointerType !== "touch") {
            void playIcon(event.currentTarget);
          }
        }}
        type="button"
      >
        <Icon className="size-16 shrink-0 overflow-visible" />
      </button>
      <VolumeController
        handleSoundVolume={(volume) => {
          setSoundState({ ...localSoundState, volume });
        }}
        isActive={isActive}
        soundId={sound.id}
        soundName={title}
      />
    </div>
  );
};
