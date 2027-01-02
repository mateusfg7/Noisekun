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
import { useMessages } from "~/hooks/use-locale";

export function SaveComboModal() {
  const { hasActiveSounds, save } = useComboActions();
  const messages = useMessages();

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
        {messages.actions.save}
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
            toast.success(messages.combos.saved);
          }}
        >
          <ModalHeader>
            <ModalTitle>{messages.combos.save}</ModalTitle>
          </ModalHeader>
          <ModalBody>
            <Input
              aria-label={messages.combos.name}
              autoFocus
              className="h-11"
              enterKeyHint="done"
              onChange={(event) => {
                setName(event.target.value);
              }}
              placeholder={messages.combos.namePlaceholder}
              value={name}
            />
          </ModalBody>
          <ModalFooter>
            <ModalClose render={<Button variant="ghost" />}>
              {messages.common.cancel}
            </ModalClose>
            <Button disabled={!name} type="submit">
              {messages.common.save}
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
