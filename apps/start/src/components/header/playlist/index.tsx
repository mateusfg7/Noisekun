import { Button } from "@noisekun/ui/components/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@noisekun/ui/components/modal";
import { Toggle } from "@noisekun/ui/components/toggle";
import {
  ListVideoIcon,
  PlayIcon,
  PlusIcon,
  RepeatIcon,
  ShuffleIcon,
  SkipForwardIcon,
  SquareIcon,
} from "lucide-react";
import { useState } from "react";

import { useMessages } from "~/hooks/use-locale";
import { playNextPlaylistItem, stopPlaylist } from "~/lib/playlist-player";
import { useComboStore } from "~/stores/combo-store";
import { usePlaylistStore } from "~/stores/playlist-store";

import { PlaylistRow } from "./playlist-row";

/** Plays saved combos one after the other, each for its own time. */
export function Playlist() {
  const messages = useMessages();
  const [isOpen, setIsOpen] = useState(false);

  const combos = useComboStore((state) => state.combos);

  const current = usePlaylistStore((state) => state.current);
  const items = usePlaylistStore((state) => state.items);
  const isLooping = usePlaylistStore((state) => state.isLooping);
  const isShuffling = usePlaylistStore((state) => state.isShuffling);
  const addItem = usePlaylistStore((state) => state.addItem);
  const setLooping = usePlaylistStore((state) => state.setLooping);
  const setShuffling = usePlaylistStore((state) => state.setShuffling);

  const comboNames = new Map(combos.map(({ id, name }) => [id, name]));
  const isPlaying = current !== null;

  return (
    <Modal onOpenChange={setIsOpen} open={isOpen}>
      <ModalTrigger
        render={
          <Button
            data-umami-event="Open playlist"
            size="icon-pill"
            title={messages.playlist.open}
            variant={isPlaying ? "secondary" : "ghost"}
          />
        }
      >
        <ListVideoIcon />
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>{messages.playlist.title}</ModalTitle>
          <ModalDescription>
            {combos.length === 0
              ? messages.playlist.noCombos
              : messages.playlist.description}
          </ModalDescription>
        </ModalHeader>
        <ModalBody>
          <div className="flex min-w-0 flex-col gap-4">
            {items.length > 0 ? (
              <ul className="flex flex-col gap-1 sm:max-h-[45dvh] sm:overflow-y-auto">
                {items.map((item, index) => (
                  <PlaylistRow
                    endsAt={current?.id === item.id ? current.endsAt : null}
                    isFirst={index === 0}
                    item={item}
                    key={item.id}
                    name={comboNames.get(item.comboId) ?? item.comboId}
                  />
                ))}
              </ul>
            ) : null}
            {combos.length > 0 ? (
              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-medium">
                  {messages.playlist.add}
                </legend>
                <div className="flex flex-wrap gap-2 sm:max-h-[20dvh] sm:overflow-y-auto">
                  {combos.map((combo) => (
                    <Button
                      className="h-11 max-w-full sm:h-8"
                      data-umami-event="Add combo to playlist"
                      key={combo.id}
                      onClick={() => {
                        addItem(combo.id);
                      }}
                      size="sm"
                      variant="secondary"
                    >
                      <PlusIcon />
                      <span className="truncate">{combo.name}</span>
                    </Button>
                  ))}
                </div>
              </fieldset>
            ) : null}
            <div className="flex gap-2">
              <Toggle
                className="h-11 flex-1 sm:h-9"
                data-umami-event="Toggle playlist loop"
                onPressedChange={setLooping}
                pressed={isLooping}
                variant="outline"
              >
                <RepeatIcon />
                {messages.playlist.loop}
              </Toggle>
              <Toggle
                className="h-11 flex-1 sm:h-9"
                data-umami-event="Toggle playlist shuffle"
                onPressedChange={setShuffling}
                pressed={isShuffling}
                variant="outline"
              >
                <ShuffleIcon />
                {messages.playlist.shuffle}
              </Toggle>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button
            data-umami-event="Skip playlist item"
            disabled={!isPlaying}
            onClick={playNextPlaylistItem}
            variant="ghost"
          >
            <SkipForwardIcon />
            {messages.playlist.skip}
          </Button>
          <Button
            data-umami-event="Play/stop playlist"
            disabled={items.length === 0}
            onClick={isPlaying ? stopPlaylist : playNextPlaylistItem}
          >
            {isPlaying ? <SquareIcon /> : <PlayIcon />}
            {isPlaying ? messages.playlist.stop : messages.playlist.play}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
