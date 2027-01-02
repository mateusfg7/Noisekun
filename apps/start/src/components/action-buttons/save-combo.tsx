import { Button } from "@noisekun/ui/components/button";
import { Input } from "@noisekun/ui/components/input";
import { CheckIcon } from "lucide-react";
import { useState } from "react";

import { useComboActions } from "~/hooks/use-combo-actions";
import { useMessages } from "~/hooks/use-locale";

const SUCCESS_FEEDBACK_MS = 2000;

export function SaveCombo() {
  const { hasActiveSounds, save } = useComboActions();
  const messages = useMessages();

  const [comboName, setComboName] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [showInput, setShowInput] = useState(false);

  const disabled = showSuccess || !hasActiveSounds;

  function handleSubmit() {
    if (!hasActiveSounds) {
      return;
    }

    if (!showInput) {
      setShowInput(true);

      return;
    }

    if (!comboName) {
      return;
    }

    save(comboName);

    setComboName("");
    setShowInput(false);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, SUCCESS_FEEDBACK_MS);
  }

  return (
    <form
      className="peer flex gap-1"
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      {showInput ? (
        <div className="animate-in fill-mode-backwards fade-in-0 zoom-in-95 motion-reduce:zoom-in-100 origin-right duration-200 ease-out">
          <Input
            aria-label={messages.combos.name}
            autoFocus
            className="w-36"
            data-testid="combo-name-input"
            disabled={disabled}
            onChange={(event) => {
              setComboName(event.target.value);
            }}
            placeholder={messages.combos.namePlaceholder}
            value={comboName}
          />
        </div>
      ) : null}
      <Button
        disabled={disabled}
        size="pill"
        title={messages.actions.saveTitle}
        type="submit"
        variant="secondary"
      >
        <span className="inline-flex min-w-9 justify-center">
          {showSuccess ? (
            <CheckIcon
              aria-label={messages.actions.saved}
              className="animate-in fill-mode-backwards fade-in-0 zoom-in-95 motion-reduce:zoom-in-100 duration-200 ease-out"
            />
          ) : (
            messages.actions.save
          )}
        </span>
      </Button>
    </form>
  );
}
