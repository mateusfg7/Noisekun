import { Button } from "@noisekun/ui/components/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@noisekun/ui/components/modal";
import { ListMusicIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

import type { Combo } from "~/stores/combo-store";

type Props = {
  combos: Combo[];
  isEmpty: boolean;
  onDelete: (id: string) => void;
  onSelect: (id: string) => void;
};

/** The phone version of the combo list, with a delete button on each row. */
export function ComboDrawer({ combos, isEmpty, onDelete, onSelect }: Props) {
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
            className="size-11"
            data-umami-event="Open combo list"
            size="icon-pill"
            title="Toggle combo list"
            variant="ghost"
          />
        }
      >
        <ListMusicIcon className="size-5" />
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Combos</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <ul className="flex flex-col gap-1">
            {combos.map((combo) => {
              const isConfirming = confirmingId === combo.id;

              return (
                <li className="flex items-center gap-1" key={combo.id}>
                  <Button
                    className="h-11 min-w-0 flex-1 justify-start"
                    data-umami-event="Select combo"
                    onClick={() => {
                      onSelect(combo.id);
                      handleOpenChange(false);
                    }}
                    size="lg"
                    variant="ghost"
                  >
                    <span className="truncate text-base font-semibold">
                      {combo.name}
                    </span>
                  </Button>
                  <Button
                    aria-label={
                      isConfirming
                        ? `Confirm deleting ${combo.name}`
                        : `Delete ${combo.name}`
                    }
                    className="h-11 min-w-11"
                    data-umami-event="Delete combo"
                    onClick={() => handleDelete(combo.id)}
                    size="lg"
                    variant={isConfirming ? "default" : "ghost"}
                  >
                    {isConfirming ? "Delete?" : <Trash2Icon />}
                  </Button>
                </li>
              );
            })}
          </ul>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
