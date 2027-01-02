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
} from "@noisekun/ui/components/modal";
import { useIsPhone } from "@noisekun/ui/hooks/use-is-phone";
import { useState } from "react";
import { toast } from "sonner";

import { useMessages } from "~/hooks/use-locale";
import { useComboStore } from "~/stores/combo-store";
import type { Combo } from "~/stores/combo-store";

type FormProps = {
  combo: Combo;
  onClose: () => void;
};

function RenameComboForm({ combo, onClose }: FormProps) {
  const isPhone = useIsPhone();
  const messages = useMessages();
  const renameCombo = useComboStore((state) => state.renameCombo);

  const [name, setName] = useState(combo.name);
  const trimmedName = name.trim();

  return (
    <form
      className="contents"
      onSubmit={(event) => {
        event.preventDefault();

        if (!trimmedName) {
          return;
        }

        renameCombo(combo.id, trimmedName);
        onClose();

        // On phones the combo list is still open and shows the new name, and a
        // toast would cover it.
        if (!isPhone) {
          toast.success(messages.combos.renamed);
        }
      }}
    >
      <ModalHeader>
        <ModalTitle>{messages.combos.rename}</ModalTitle>
      </ModalHeader>
      <ModalBody>
        <Input
          aria-label={messages.combos.name}
          autoFocus
          className="h-11 sm:h-9"
          data-testid="rename-combo-input"
          enterKeyHint="done"
          onChange={(event) => {
            setName(event.target.value);
          }}
          onFocus={(event) => {
            event.target.select();
          }}
          placeholder={messages.combos.namePlaceholder}
          value={name}
        />
      </ModalBody>
      <ModalFooter>
        <ModalClose render={<Button variant="ghost" />}>
          {messages.common.cancel}
        </ModalClose>
        <Button
          data-umami-event="Rename combo"
          disabled={!trimmedName}
          type="submit"
        >
          {messages.common.save}
        </Button>
      </ModalFooter>
    </form>
  );
}

type Props = {
  /** Kept while the modal closes, so its content doesn't vanish mid-animation. */
  combo: Combo | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function RenameComboModal({ combo, isOpen, onOpenChange }: Props) {
  return (
    <Modal onOpenChange={onOpenChange} open={isOpen}>
      <ModalContent>
        {combo ? (
          <RenameComboForm
            combo={combo}
            key={combo.id}
            onClose={() => {
              onOpenChange(false);
            }}
          />
        ) : null}
      </ModalContent>
    </Modal>
  );
}
