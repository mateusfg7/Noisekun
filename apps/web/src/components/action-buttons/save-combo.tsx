import { Button } from "@noisekun/ui/components/button";
import { Input } from "@noisekun/ui/components/input";
import { CheckIcon } from "lucide-react";
import { useState } from "react";

import { useComboActions } from "~/hooks/use-combo-actions";

const SUCCESS_FEEDBACK_MS = 2000;

export function SaveCombo() {
  const { hasActiveSounds, save } = useComboActions();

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

    setTimeout(() => setShowSuccess(false), SUCCESS_FEEDBACK_MS);
  }

  return (
    <form
      className="flex gap-1"
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      {showInput ? (
        <Input
          aria-label="Combo name"
          autoFocus
          className="h-6 w-32"
          data-testid="combo-name-input"
          disabled={disabled}
          onChange={(event) => setComboName(event.target.value)}
          placeholder="combo name..."
          value={comboName}
        />
      ) : null}
      <Button
        disabled={disabled}
        size="pill"
        title="Save current combo"
        type="submit"
        variant="secondary"
      >
        <span className="inline-flex w-8 justify-center">
          {showSuccess ? <CheckIcon aria-label="Saved" /> : "save"}
        </span>
      </Button>
    </form>
  );
}
