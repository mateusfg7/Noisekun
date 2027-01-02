"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@noisekun/ui/components/alert-dialog";
import { Button } from "@noisekun/ui/components/button";
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@noisekun/ui/components/modal";
import { useIsPhone } from "@noisekun/ui/hooks/use-is-phone";

import { useMessages } from "~/hooks/use-locale";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { useUserInteractionStore } from "~/stores/user-interaction-store";

/**
 * Browsers block autoplay until the user interacts with the page, so a shared
 * combo link asks for a click before its sounds start.
 */
export function InteractionModal() {
  const isPhone = useIsPhone();
  const messages = useMessages();

  const bulkSoundUpdate = useSoundsStateStore((state) => state.bulkUpdate);
  const soundStates = useSoundsStateStore((state) => state.sounds);

  const userHasInteracted = useUserInteractionStore(
    (state) => state.userHasInteracted
  );

  const setUserHasInteracted = useUserInteractionStore(
    (state) => state.setUserHasInteracted
  );

  function play() {
    setUserHasInteracted(true);
  }

  function cancel() {
    bulkSoundUpdate(soundStates.map((sound) => ({ ...sound, active: false })));
    setUserHasInteracted(true);
  }

  function handleOpenChange(open: boolean) {
    if (!open) {
      cancel();
    }
  }

  if (isPhone) {
    return (
      <Modal
        disablePointerDismissal
        onOpenChange={handleOpenChange}
        open={!userHasInteracted}
      >
        <ModalContent>
          <ModalHeader>
            <ModalTitle>{messages.sharedCombo.title}</ModalTitle>
            <ModalDescription>
              {messages.sharedCombo.description}
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button
              data-umami-event="Cancel combo"
              onClick={cancel}
              variant="outline"
            >
              {messages.common.cancel}
            </Button>
            <Button data-umami-event="Play combo" onClick={play}>
              {messages.sharedCombo.play}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  return (
    <AlertDialog onOpenChange={handleOpenChange} open={!userHasInteracted}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{messages.sharedCombo.title}</AlertDialogTitle>
          <AlertDialogDescription>
            {messages.sharedCombo.description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel data-umami-event="Cancel combo">
            {messages.common.cancel}
          </AlertDialogCancel>
          <AlertDialogAction data-umami-event="Play combo" onClick={play}>
            {messages.sharedCombo.play}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
