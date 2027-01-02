import { Button } from "@noisekun/ui/components/button";

import { useComboActions } from "~/hooks/use-combo-actions";
import { useMessages } from "~/hooks/use-locale";

export function Clear() {
  const { clear, hasActiveSounds } = useComboActions();
  const messages = useMessages();

  return (
    <Button
      data-umami-event="Clear Button"
      disabled={!hasActiveSounds}
      onClick={clear}
      size="pill"
      title={messages.actions.clearTitle}
      variant="secondary"
    >
      {messages.actions.clear}
    </Button>
  );
}
