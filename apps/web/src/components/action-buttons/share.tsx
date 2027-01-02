import { Button } from "@noisekun/ui/components/button";

import { useComboActions } from "~/hooks/use-combo-actions";
import { useMessages } from "~/hooks/use-locale";

export function Share() {
  const { hasActiveSounds, share } = useComboActions();
  const messages = useMessages();

  return (
    <Button
      data-umami-event="Share Button"
      disabled={!hasActiveSounds}
      onClick={() => {
        void share();
      }}
      size="pill"
      title={messages.actions.shareTitle}
      variant="secondary"
    >
      {messages.actions.share}
    </Button>
  );
}
