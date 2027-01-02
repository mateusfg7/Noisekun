import { Button } from "@noisekun/ui/components/button";
import { Field, FieldLabel } from "@noisekun/ui/components/field";
import { Input } from "@noisekun/ui/components/input";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@noisekun/ui/components/modal";
import { useState } from "react";

import { useMessages } from "~/hooks/use-locale";
import { padZero } from "~/utils/pad-zero";

const DEFAULT_MINUTES = 25;
const MAX_MINUTES = 99;

export type ConfigModalProps = {
  displayMinutes: string;
  displaySeconds: string;
  minutes: string;
  isLoading: boolean;
  /** Pulses the time while the alarm rings. */
  isRinging: boolean;
  setMinutes: (minutes: number) => void;
};

export function ConfigModal({
  minutes,
  isLoading,
  isRinging,
  setMinutes,
  displayMinutes,
  displaySeconds,
}: ConfigModalProps) {
  const messages = useMessages();

  const [isOpen, setIsOpen] = useState(false);
  const [localMinutes, setLocalMinutes] = useState(Number(minutes));

  function handleOpenChange(open: boolean) {
    // Start from the current duration every time the dialog opens.
    if (open) {
      setLocalMinutes(Number(minutes));
    }

    setIsOpen(open);
  }

  function handleSave() {
    setMinutes(Math.max(localMinutes, 1));
    setIsOpen(false);
  }

  function updateTime(value: string) {
    const time = Number(value);

    if (Number.isFinite(time)) {
      setLocalMinutes(Math.min(Math.max(Math.trunc(time), 0), MAX_MINUTES));
    }
  }

  return (
    <Modal onOpenChange={handleOpenChange} open={isOpen}>
      <div
        className="flex items-center justify-center"
        data-testid="pomodoro-timer"
      >
        <ModalTrigger
          render={
            <Button
              aria-label={messages.pomodoro.openConfig(
                `${displayMinutes}:${displaySeconds}`
              )}
              data-testid="pomodoro-timer-button"
              data-umami-event="Open pomodoro config"
              disabled={isLoading}
              size="timer"
              title={messages.pomodoro.timer}
              variant="secondary"
            />
          }
        >
          <span
            className="data-[ringing=true]:animate-ringing tabular-nums"
            data-ringing={isRinging}
          >
            <span className="font-bold">{displayMinutes}</span>
            <span>:</span>
            <span className="font-bold">{displaySeconds}</span>
          </span>
        </ModalTrigger>
      </div>

      <ModalContent>
        <ModalHeader>
          <ModalTitle>{messages.pomodoro.configTitle}</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <Field orientation="horizontal">
            <FieldLabel className="flex-1" htmlFor="minutes">
              {messages.pomodoro.minutes}
            </FieldLabel>
            <Input
              className="h-11 w-20 text-center sm:h-9"
              data-testid="minutes-input"
              id="minutes"
              inputMode="numeric"
              onChange={(event) => {
                updateTime(event.target.value);
              }}
              value={padZero(localMinutes)}
            />
          </Field>
        </ModalBody>
        <ModalFooter>
          <Button
            data-umami-event="Reset pomodoro config"
            onClick={() => {
              setLocalMinutes(DEFAULT_MINUTES);
            }}
            variant="ghost"
          >
            {messages.pomodoro.reset}
          </Button>
          <Button data-umami-event="Save pomodoro config" onClick={handleSave}>
            {messages.common.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
