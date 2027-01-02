import { Button } from "@noisekun/ui/components/button";
import { Input } from "@noisekun/ui/components/input";
import { cn } from "@noisekun/ui/lib/utils";
import { ArrowUpIcon, PlayIcon, Volume2Icon, XIcon } from "lucide-react";
import { useState } from "react";

import { useMessages } from "~/hooks/use-locale";
import { playPlaylistItem, removePlaylistItem } from "~/lib/playlist-player";
import {
  MAX_PLAYLIST_MINUTES,
  usePlaylistStore,
} from "~/stores/playlist-store";
import type { PlaylistItem } from "~/stores/playlist-store";

import { RemainingTime } from "./remaining-time";

type Props = {
  /** When the item ends, as a timestamp. `null` while it isn't playing. */
  endsAt: number | null;
  isFirst: boolean;
  item: PlaylistItem;
  name: string;
};

export function PlaylistRow({ endsAt, isFirst, item, name }: Props) {
  const messages = useMessages();

  const moveItemUp = usePlaylistStore((state) => state.moveItemUp);
  const setMinutes = usePlaylistStore((state) => state.setMinutes);

  // What is being typed, which can be empty. `null` shows the saved minutes.
  const [draft, setDraft] = useState<string | null>(null);

  const isPlaying = endsAt !== null;

  function updateMinutes(value: string) {
    const digits = value.replaceAll(/\D/gu, "");
    const minutes = Math.min(Number(digits), MAX_PLAYLIST_MINUTES);

    setDraft(digits && String(minutes));

    if (minutes > 0) {
      setMinutes(item.id, minutes);
    }
  }

  return (
    <li
      className={cn(
        "flex items-center rounded-lg transition-colors",
        isPlaying && "bg-foreground/10"
      )}
    >
      <Button
        aria-current={isPlaying}
        aria-label={messages.playlist.playItem(name)}
        className="h-12 min-w-0 flex-1 justify-start"
        data-umami-event="Play playlist item"
        onClick={() => {
          playPlaylistItem(item.id);
        }}
        size="lg"
        variant="ghost"
      >
        {isPlaying ? <Volume2Icon /> : <PlayIcon />}
        <span className="flex min-w-0 flex-col items-start gap-0.5">
          <span className="max-w-full truncate leading-tight font-semibold">
            {name}
          </span>
          {isPlaying ? (
            <span className="text-muted-foreground text-xs leading-tight">
              <RemainingTime endsAt={endsAt} />
            </span>
          ) : null}
        </span>
      </Button>
      <Input
        aria-label={messages.playlist.minutesOf(name)}
        className="h-11 w-14 text-center sm:h-9"
        inputMode="numeric"
        onBlur={() => {
          setDraft(null);
        }}
        onChange={(event) => {
          updateMinutes(event.target.value);
        }}
        value={draft ?? String(item.minutes)}
      />
      <span
        aria-hidden="true"
        className="text-muted-foreground pr-1 pl-1.5 text-xs"
      >
        min
      </span>
      <Button
        aria-label={messages.playlist.moveUp(name)}
        className="h-11 w-9 sm:h-9 sm:w-8"
        data-umami-event="Move playlist item"
        disabled={isFirst}
        onClick={() => {
          moveItemUp(item.id);
        }}
        size="icon"
        variant="ghost"
      >
        <ArrowUpIcon />
      </Button>
      <Button
        aria-label={messages.playlist.remove(name)}
        className="h-11 w-9 sm:h-9 sm:w-8"
        data-umami-event="Remove playlist item"
        onClick={() => {
          removePlaylistItem(item.id);
        }}
        size="icon"
        variant="ghost"
      >
        <XIcon />
      </Button>
    </li>
  );
}
