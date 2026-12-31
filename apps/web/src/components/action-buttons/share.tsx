import { Button } from "@noisekun/ui/components/button";

import { useComboActions } from "~/hooks/use-combo-actions";

export function Share() {
  const { hasActiveSounds, share } = useComboActions();

  return (
    <Button
      data-umami-event="Share Button"
      disabled={!hasActiveSounds}
      onClick={() => {
        void share();
      }}
      size="pill"
      title="Share current combo"
      variant="secondary"
    >
      share
    </Button>
  );
}
