import { Pomodoro } from "~/components/header/pomodoro";

import { Clear } from "./clear";
import { SaveCombo } from "./save-combo";
import { Share } from "./share";

export function ActionButtons() {
  return (
    <div
      className="flex w-full items-center justify-center gap-2 sm:justify-between"
      data-testid="action-buttons"
    >
      <Pomodoro />
      {/* On phones these live in the bottom bar. */}
      <div className="hidden items-center gap-2 sm:flex">
        <SaveCombo />
        {/* The row has no space for these next to the combo name input. */}
        <div className="flex items-center gap-2 max-md:peer-has-[input]:hidden">
          <Share />
          <Clear />
        </div>
      </div>
    </div>
  );
}
