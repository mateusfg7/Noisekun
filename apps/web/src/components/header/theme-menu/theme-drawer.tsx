import { Button } from "@noisekun/ui/components/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@noisekun/ui/components/modal";
import { cn } from "@noisekun/ui/lib/utils";
import { PaintbrushIcon } from "lucide-react";
import { useState } from "react";

import type { Theme } from "~/stores/theme-store";

import { themeList } from "./theme-list";

type Props = {
  currentTheme: Theme;
  onSelect: (theme: Theme) => void;
};

/** The phone version of the theme menu: every theme fits without scrolling. */
export function ThemeDrawer({ currentTheme, onSelect }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Modal onOpenChange={setIsOpen} open={isOpen}>
      <ModalTrigger
        render={
          <Button
            className="size-11"
            data-umami-event="Open theme menu"
            size="icon-pill"
            title="Toggle theme menu"
            variant="ghost"
          />
        }
      >
        <PaintbrushIcon className="size-5" />
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Theme</ModalTitle>
        </ModalHeader>
        <ModalBody>
          {/* Three plain colors in the first row, then the scenes in pairs. */}
          <div className="grid grid-cols-6 gap-2">
            {themeList.map((theme) => (
              <button
                aria-pressed={currentTheme === theme.id}
                className={cn(
                  "focus-visible:ring-foreground col-span-3 flex h-24 items-center justify-center rounded-lg border-2 border-transparent bg-cover bg-center bg-origin-border text-base font-bold shadow-md transition outline-none focus-visible:ring-2 active:scale-97 aria-pressed:border-current nth-[-n+3]:col-span-2 nth-[-n+3]:h-16",
                  theme.preview
                )}
                data-umami-event={`Select ${theme.title} Theme`}
                key={theme.id}
                onClick={() => {
                  onSelect(theme.id);
                  setIsOpen(false);
                }}
                type="button"
              >
                {theme.title}
              </button>
            ))}
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
