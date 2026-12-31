import { Button } from "@noisekun/ui/components/button";

import { useComboActions } from "~/hooks/use-combo-actions";

export function Clear() {
  const { clear, hasActiveSounds } = useComboActions();

  return (
    <Button
      data-umami-event="Clear Button"
      disabled={!hasActiveSounds}
      onClick={clear}
      size="pill"
      title="Clear all active sounds"
      variant="secondary"
    >
      clear
    </Button>
  );
}
