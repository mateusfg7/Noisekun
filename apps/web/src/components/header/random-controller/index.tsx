import { Toggle } from "@noisekun/ui/components/toggle";
import { ZapIcon } from "lucide-react";

import { useMessages } from "~/hooks/use-locale";
import { useGlobalRandomModeStore } from "~/stores/random-mode-store";

export function RandomModeButton() {
  const messages = useMessages();
  const randomMode = useGlobalRandomModeStore((state) => state.randomMode);

  const setRandomMode = useGlobalRandomModeStore(
    (state) => state.setRandomMode
  );

  const label = randomMode
    ? messages.randomMode.disable
    : messages.randomMode.enable;

  return (
    <Toggle
      aria-label={label}
      data-umami-event="Enable/Disable Random Mode"
      onPressedChange={setRandomMode}
      pressed={randomMode}
      title={label}
    >
      <ZapIcon />
    </Toggle>
  );
}
