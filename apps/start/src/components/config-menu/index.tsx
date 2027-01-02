import { Button } from "@noisekun/ui/components/button";
import { FieldGroup } from "@noisekun/ui/components/field";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@noisekun/ui/components/modal";
import { SettingsIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { useLocale, useMessages } from "~/hooks/use-locale";
import type { Locale } from "~/i18n";
import { useLocaleStore } from "~/stores/locale-store";
import { useGlobalRandomModeStore } from "~/stores/random-mode-store";

import { LanguageSetting } from "./options/language-setting";
import { RandomVolumeSettings } from "./options/random-volume-settings";

type Action = {
  save: () => { error?: string };
  reset: () => void;
  wasChanged: () => boolean;
};

export function ConfigMenu() {
  const messages = useMessages();
  const locale = useLocale();
  const setLocale = useLocaleStore((state) => state.setLocale);

  // `null` until another language is picked in the open menu.
  const [newLocale, setNewLocale] = useState<Locale | null>(null);

  const [isOpen, setIsOpen] = useState(false);

  const randomModeStore = useGlobalRandomModeStore();

  const [transitionTime, setTransitionTime] = useState(
    randomModeStore.updateTransitionTimeInMs
  );

  const [updateInterval, setUpdateInterval] = useState(
    randomModeStore.updateIntervalInMs
  );

  const [updateSteps, setUpdateSteps] = useState(randomModeStore.updateSteps);

  const randomModeTransitionTime: Action = {
    reset: () => {
      setTransitionTime(randomModeStore.updateTransitionTimeInMs);
    },
    save: () => {
      const transitionTimeInMs = transitionTime;

      const MAX_TRANSITION_TIME = updateInterval - 1000;
      const MIN_TRANSITION_TIME = 1000; // 1 second

      if (transitionTimeInMs < MIN_TRANSITION_TIME) {
        return {
          error: messages.settings.transitionTooShort(
            MIN_TRANSITION_TIME / 1000
          ),
        };
      }

      if (transitionTimeInMs > MAX_TRANSITION_TIME) {
        return {
          error: messages.settings.transitionTooLong(
            MAX_TRANSITION_TIME / 1000
          ),
        };
      }

      randomModeStore.setUpdateTransitionTime(transitionTimeInMs);

      return {};
    },
    wasChanged: () =>
      transitionTime !== randomModeStore.updateTransitionTimeInMs,
  };

  const randomModeUpdateInterval: Action = {
    reset: () => {
      setUpdateInterval(randomModeStore.updateIntervalInMs);
    },
    save: () => {
      const updateIntervalInMs = updateInterval;

      const MIN_INTERVAL = 5 * 1000; // 5 seconds
      const MAX_INTERVAL = 10 * 60 * 1000; // 10 minutes

      if (updateIntervalInMs < MIN_INTERVAL) {
        return {
          error: messages.settings.intervalTooShort(MIN_INTERVAL / 1000),
        };
      }

      if (updateIntervalInMs > MAX_INTERVAL) {
        return {
          error: messages.settings.intervalTooLong(MAX_INTERVAL / 1000),
        };
      }

      randomModeStore.setUpdateInterval(updateIntervalInMs);

      return {};
    },
    wasChanged: () => updateInterval !== randomModeStore.updateIntervalInMs,
  };

  const randomModeUpdateSteps: Action = {
    reset: () => {
      setUpdateSteps(randomModeStore.updateSteps);
    },
    save: () => {
      randomModeStore.setUpdateSteps(updateSteps);

      return {};
    },
    wasChanged: () => updateSteps !== randomModeStore.updateSteps,
  };

  const language: Action = {
    reset: () => {
      setNewLocale(null);
    },
    save: () => {
      if (newLocale !== null) {
        setLocale(newLocale);
        setNewLocale(null);
      }

      return {};
    },
    wasChanged: () => newLocale !== null && newLocale !== locale,
  };

  const actionList: Action[] = [
    language,
    randomModeUpdateInterval,
    randomModeUpdateSteps,
    randomModeTransitionTime,
  ];

  function closeModal() {
    setIsOpen(false);
  }

  function handleSave() {
    const errors = actionList.flatMap(({ save }) => save().error ?? []);

    if (errors.length > 0) {
      for (const error of errors) {
        toast.error(error);
      }
    } else {
      closeModal();
    }
  }

  function handleCancel() {
    for (const action of actionList) {
      action.reset();
    }

    closeModal();
  }

  return (
    <Modal
      onOpenChange={(open) => {
        if (open) {
          setIsOpen(true);
        } else {
          handleCancel();
        }
      }}
      open={isOpen}
    >
      <ModalTrigger
        render={
          <Button
            data-umami-event="Open config menu"
            size="icon-pill"
            title={messages.settings.open}
            variant="ghost"
          />
        }
      >
        <SettingsIcon />
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>{messages.settings.title}</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <FieldGroup>
            <LanguageSetting
              onChange={setNewLocale}
              value={newLocale ?? locale}
              wasChanged={language.wasChanged()}
            />
            <RandomVolumeSettings
              updateInterval={{
                set: setUpdateInterval,
                value: updateInterval,
                wasChanged: randomModeUpdateInterval.wasChanged(),
              }}
              updateSteps={{
                set: setUpdateSteps,
                value: updateSteps,
                wasChanged: randomModeUpdateSteps.wasChanged(),
              }}
              updateTransitionTime={{
                set: setTransitionTime,
                value: transitionTime,
                wasChanged: randomModeTransitionTime.wasChanged(),
              }}
            />
          </FieldGroup>
        </ModalBody>
        <ModalFooter>
          <Button
            data-umami-event="Reset config"
            onClick={handleCancel}
            variant="ghost"
          >
            {messages.common.cancel}
          </Button>
          <Button data-umami-event="Save config" onClick={handleSave}>
            {messages.common.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
