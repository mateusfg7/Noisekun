import { Button } from "@noisekun/ui/components/button";
import { Input } from "@noisekun/ui/components/input";
import {
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@noisekun/ui/components/modal";
import { BookmarkPlusIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { useComboActions } from "~/hooks/use-combo-actions";

export function SaveComboModal() {
  const { hasActiveSounds, save } = useComboActions();

  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");

  function handleOpenChange(open: boolean) {
    // Start empty every time the dialog opens.
    if (open) {
      setName("");
    }

    setIsOpen(open);
  }

  return (
    <Modal onOpenChange={handleOpenChange} open={isOpen}>
      <ModalTrigger
        disabled={!hasActiveSounds}
        render={<Button size="bar" variant="ghost" />}
      >
        <BookmarkPlusIcon />
        save
      </ModalTrigger>
      <ModalContent>
        <form
          className="contents"
          onSubmit={(event) => {
            event.preventDefault();

            if (!name) {
              return;
            }

            save(name);
            setIsOpen(false);
            toast.success("Combo saved");
          }}
        >
          <ModalHeader>
            <ModalTitle>Save combo</ModalTitle>
          </ModalHeader>
          <ModalBody>
            <Input
              aria-label="Combo name"
              autoFocus
              className="h-11"
              enterKeyHint="done"
              onChange={(event) => {
                setName(event.target.value);
              }}
              placeholder="combo name..."
              value={name}
            />
          </ModalBody>
          <ModalFooter>
            <ModalClose render={<Button variant="ghost" />}>Cancel</ModalClose>
            <Button disabled={!name} type="submit">
              Save
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
