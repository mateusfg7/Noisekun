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

import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { useUserInteractionStore } from "~/stores/user-interaction-store";

const TITLE = "New combo detected!";
const DESCRIPTION = "This link comes with a sound combo. Play it?";

/**
 * Browsers block autoplay until the user interacts with the page, so a shared
 * combo link asks for a click before its sounds start.
 */
export function InteractionModal() {
  const isPhone = useIsPhone();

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
            <ModalTitle>{TITLE}</ModalTitle>
            <ModalDescription>{DESCRIPTION}</ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button
              data-umami-event="Cancel combo"
              onClick={cancel}
              variant="outline"
            >
              Cancel
            </Button>
            <Button data-umami-event="Play combo" onClick={play}>
              Play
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
          <AlertDialogTitle>{TITLE}</AlertDialogTitle>
          <AlertDialogDescription>{DESCRIPTION}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel data-umami-event="Cancel combo">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction data-umami-event="Play combo" onClick={play}>
            Play
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
