import { Button } from "@noisekun/ui/components/button";
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@noisekun/ui/components/modal";

import { useMessages } from "~/hooks/use-locale";

type FinishModalProps = {
  isOpen: boolean;
  onRestart: () => void;
  onStop: () => void;
};

/**
 * Opens while the alarm rings, so it's clear how to silence it. Dismissing it
 * in any way also stops the alarm.
 */
export function FinishModal({ isOpen, onRestart, onStop }: FinishModalProps) {
  const messages = useMessages();

  function handleOpenChange(open: boolean) {
    if (!open) {
      onStop();
    }
  }

  return (
    <Modal onOpenChange={handleOpenChange} open={isOpen}>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>{messages.pomodoro.finishedTitle}</ModalTitle>
          <ModalDescription>
            {messages.pomodoro.finishedDescription}
          </ModalDescription>
        </ModalHeader>
        <ModalFooter>
          <Button
            data-umami-event="Stop pomodoro alarm"
            onClick={onStop}
            variant="outline"
          >
            {messages.pomodoro.stop}
          </Button>
          <Button
            data-umami-event="Restart finished pomodoro"
            onClick={onRestart}
          >
            {messages.pomodoro.restart}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
