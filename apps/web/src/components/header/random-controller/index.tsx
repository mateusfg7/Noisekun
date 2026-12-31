import { Toggle } from "@noisekun/ui/components/toggle";
import { ZapIcon } from "lucide-react";

import { useGlobalRandomModeStore } from "~/stores/random-mode-store";

export function RandomModeButton() {
  const randomMode = useGlobalRandomModeStore((state) => state.randomMode);

  const setRandomMode = useGlobalRandomModeStore(
    (state) => state.setRandomMode
  );

  return (
    <Toggle
      aria-label={randomMode ? "Disable random mode" : "Enable random mode"}
      data-umami-event="Enable/Disable Random Mode"
      onPressedChange={setRandomMode}
      pressed={randomMode}
      title={randomMode ? "Disable random mode" : "Enable random mode"}
    >
      <ZapIcon />
    </Toggle>
  );
}
