import { Button } from "@noisekun/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@noisekun/ui/components/dialog";
import { Input } from "@noisekun/ui/components/input";
import { BookmarkPlusIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { useComboActions } from "~/hooks/use-combo-actions";

export function SaveComboDialog() {
  const { hasActiveSounds, save } = useComboActions();

  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");

  function handleOpenChange(open: boolean) {
    // Start empty every time the dialog opens.
    if (open) {
      setName("");
    }

    setIsOpen(open);
  }

  return (
    <Dialog onOpenChange={handleOpenChange} open={isOpen}>
      <DialogTrigger
        disabled={!hasActiveSounds}
        render={<Button size="bar" variant="ghost" />}
      >
        <BookmarkPlusIcon />
        save
      </DialogTrigger>
      {/* Sits above the middle so the keyboard doesn't cover it. */}
      <DialogContent className="top-1/3" showCloseButton={false}>
        <form
          className="contents"
          onSubmit={(event) => {
            event.preventDefault();

            if (!name) {
              return;
            }

            save(name);
            setIsOpen(false);
            toast.success("Combo saved");
          }}
        >
          <DialogHeader>
            <DialogTitle>Save combo</DialogTitle>
          </DialogHeader>
          <Input
            aria-label="Combo name"
            autoFocus
            className="h-11"
            enterKeyHint="done"
            onChange={(event) => setName(event.target.value)}
            placeholder="combo name..."
            value={name}
          />
          <DialogFooter className="flex-row justify-end">
            <DialogClose render={<Button size="touch" variant="ghost" />}>
              Cancel
            </DialogClose>
            <Button size="touch" disabled={!name} type="submit">
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
