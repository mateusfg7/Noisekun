import { Button } from "@noisekun/ui/components/button";
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@noisekun/ui/components/modal";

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
  function handleOpenChange(open: boolean) {
    if (!open) {
      onStop();
    }
  }

  return (
    <Modal onOpenChange={handleOpenChange} open={isOpen}>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Time&apos;s up!</ModalTitle>
          <ModalDescription>
            Stop the alarm, or restart the timer for another round.
          </ModalDescription>
        </ModalHeader>
        <ModalFooter>
          <Button
            data-umami-event="Stop pomodoro alarm"
            onClick={onStop}
            variant="outline"
          >
            Stop
          </Button>
          <Button
            data-umami-event="Restart finished pomodoro"
            onClick={onRestart}
          >
            Restart
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
