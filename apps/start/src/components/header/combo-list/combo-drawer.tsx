import { Button } from "@noisekun/ui/components/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@noisekun/ui/components/modal";
import { cn } from "@noisekun/ui/lib/utils";
import {
  ListMusicIcon,
  PauseIcon,
  PencilIcon,
  PlayIcon,
  Trash2Icon,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

import { sounds } from "~/data/sounds";
import { useMessages } from "~/hooks/use-locale";
import type { Combo } from "~/stores/combo-store";

type Props = {
  /** Modals that open on top of the drawer. */
  children: ReactNode;
  combos: Combo[];
  isEmpty: boolean;
  onDelete: (id: string) => void;
  onRename: (combo: Combo) => void;
  onToggle: (id: string) => void;
  playingId: string | null;
};

/**
 * The phone version of the combo list. It stays open while combos are played
 * and stopped, so the rows show what each tap did.
 */
export function ComboDrawer({
  children,
  combos,
  isEmpty,
  onDelete,
  onRename,
  onToggle,
  playingId,
}: Props) {
  const messages = useMessages();

  // Saved combos can have sounds that no longer exist.
  const soundTitles = new Map<string, string>(
    sounds.map(({ id }) => [id, messages.sounds[id]])
  );

  const getSoundNames = (combo: Combo) =>
    combo.sounds
      .map((sound) => soundTitles.get(sound.id) ?? sound.id)
      .join(", ");

  const [isOpen, setIsOpen] = useState(false);

  // Deleting can't be undone and the button is easy to hit by accident, so it
  // takes a second tap.
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  function handleOpenChange(open: boolean) {
    setConfirmingId(null);
    setIsOpen(open);
  }

  function handleDelete(id: string) {
    if (confirmingId !== id) {
      setConfirmingId(id);

      return;
    }

    onDelete(id);
    setConfirmingId(null);

    if (combos.length === 1) {
      setIsOpen(false);
    }
  }

  return (
    <Modal onOpenChange={handleOpenChange} open={isOpen}>
      <ModalTrigger
        disabled={isEmpty}
        render={
          <Button
            data-umami-event="Open combo list"
            size="icon-pill"
            title={messages.combos.toggle}
            variant="ghost"
          />
        }
      >
        <ListMusicIcon />
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>{messages.combos.title}</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <ul className="flex flex-col gap-1">
            {combos.map((combo) => {
              const isConfirming = confirmingId === combo.id;
              const isPlaying = playingId === combo.id;

              return (
                <li
                  className={cn(
                    "flex items-center gap-1 rounded-lg transition-colors",
                    isPlaying && "bg-foreground/10"
                  )}
                  key={combo.id}
                >
                  <Button
                    aria-pressed={isPlaying}
                    className="h-14 min-w-0 flex-1 justify-start"
                    data-umami-event="Select combo"
                    onClick={() => {
                      onToggle(combo.id);
                      setConfirmingId(null);
                    }}
                    size="lg"
                    variant="ghost"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors",
                          isPlaying
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        )}
                      >
                        {isPlaying ? (
                          <PauseIcon className="size-4 fill-current" />
                        ) : (
                          <PlayIcon className="size-4 translate-x-px fill-current" />
                        )}
                      </span>
                      <span className="flex min-w-0 flex-col items-start gap-0.5">
                        <span className="max-w-full truncate text-base leading-tight font-semibold">
                          {combo.name}
                        </span>
                        <span className="text-muted-foreground max-w-full truncate text-xs leading-tight">
                          {getSoundNames(combo)}
                        </span>
                      </span>
                    </span>
                  </Button>
                  <Button
                    aria-label={messages.combos.renameLabel(combo.name)}
                    className="h-11 min-w-11"
                    data-umami-event="Open rename combo"
                    onClick={() => {
                      setConfirmingId(null);
                      onRename(combo);
                    }}
                    size="lg"
                    variant="ghost"
                  >
                    <PencilIcon />
                  </Button>
                  <Button
                    aria-label={
                      isConfirming
                        ? messages.combos.confirmDeleteLabel(combo.name)
                        : messages.combos.deleteLabel(combo.name)
                    }
                    className="h-11 min-w-11"
                    data-umami-event="Delete combo"
                    onClick={() => {
                      handleDelete(combo.id);
                    }}
                    size="lg"
                    variant={isConfirming ? "default" : "ghost"}
                  >
                    {isConfirming ? (
                      messages.combos.confirmDelete
                    ) : (
                      <Trash2Icon />
                    )}
                  </Button>
                </li>
              );
            })}
          </ul>
        </ModalBody>
        {children}
      </ModalContent>
    </Modal>
  );
}
