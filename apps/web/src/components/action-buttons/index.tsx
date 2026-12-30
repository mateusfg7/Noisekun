import { Pomodoro } from "~/components/header/pomodoro";

import { Clear } from "./clear";
import { SaveCombo } from "./save-combo";
import { Share } from "./share";

export function ActionButtons() {
  return (
    <div
      className="xs:justify-between flex w-full flex-wrap items-center justify-center gap-2"
      data-testid="action-buttons"
    >
      <Pomodoro />
      <div className="flex min-w-0 items-center gap-2">
        <SaveCombo />
        <Share />
        <Clear />
      </div>
    </div>
  );
}
