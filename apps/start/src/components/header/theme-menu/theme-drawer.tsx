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

import { useMessages } from "~/hooks/use-locale";
import { en } from "~/i18n/en";
import type { Theme } from "~/stores/theme-store";

import { themeList } from "./theme-list";

type Props = {
  currentTheme: Theme;
  onSelect: (theme: Theme) => void;
};

/** The phone version of the theme menu: every theme fits without scrolling. */
export function ThemeDrawer({ currentTheme, onSelect }: Props) {
  const messages = useMessages();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Modal onOpenChange={setIsOpen} open={isOpen}>
      <ModalTrigger
        render={
          <Button
            data-umami-event="Open theme menu"
            size="icon-pill"
            title={messages.themes.toggle}
            variant="ghost"
          />
        }
      >
        <PaintbrushIcon />
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>{messages.themes.title}</ModalTitle>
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
                data-umami-event={`Select ${en.themes[theme.id]} Theme`}
                key={theme.id}
                onClick={() => {
                  onSelect(theme.id);
                  setIsOpen(false);
                }}
                type="button"
              >
                {messages.themes[theme.id]}
              </button>
            ))}
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
