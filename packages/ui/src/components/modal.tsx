"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@noisekun/ui/components/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@noisekun/ui/components/drawer";
import { useIsPhone } from "@noisekun/ui/hooks/use-is-phone";
import * as React from "react";

/*
 * A dialog from `sm` up and a bottom drawer on phones. The root picks one and
 * the parts follow it.
 */

const ModalContext = React.createContext(false);

const useIsDrawer = () => React.useContext(ModalContext);

type ModalProps = {
  children: React.ReactNode;
  /** Keep the modal open when the user taps outside of it. */
  disablePointerDismissal?: boolean;
  onOpenChange: (open: boolean) => void;
  open: boolean;
};

function Modal({ onOpenChange, ...props }: ModalProps) {
  const isPhone = useIsPhone();

  return (
    <ModalContext.Provider value={isPhone}>
      {isPhone ? (
        <Drawer
          onOpenChange={(open) => onOpenChange(open)}
          showSwipeHandle
          {...props}
        />
      ) : (
        <Dialog onOpenChange={(open) => onOpenChange(open)} {...props} />
      )}
    </ModalContext.Provider>
  );
}

type ModalButtonProps = Pick<
  React.ComponentProps<"button">,
  "children" | "disabled"
> & { render: React.ReactElement };

function ModalTrigger(props: ModalButtonProps) {
  return useIsDrawer() ? (
    <DrawerTrigger {...props} />
  ) : (
    <DialogTrigger {...props} />
  );
}

function ModalClose(props: ModalButtonProps) {
  return useIsDrawer() ? (
    <DrawerClose {...props} />
  ) : (
    <DialogClose {...props} />
  );
}

function ModalContent({ children }: { children: React.ReactNode }) {
  if (!useIsDrawer()) {
    return <DialogContent showCloseButton={false}>{children}</DialogContent>;
  }

  return (
    <DrawerPrimitive.VirtualKeyboardProvider>
      {/* The bottom padding lifts the content above the software keyboard. */}
      <DrawerContent className="**:data-[slot=drawer-swipe-handle]:after:bg-foreground/30 pb-[max(var(--spacing-safe-bottom),calc(var(--drawer-keyboard-inset,0px)+0.75rem))] motion-reduce:transition-none">
        {children}
      </DrawerContent>
    </DrawerPrimitive.VirtualKeyboardProvider>
  );
}

function ModalHeader(props: React.ComponentProps<"div">) {
  return useIsDrawer() ? (
    <DrawerHeader {...props} />
  ) : (
    <DialogHeader {...props} />
  );
}

function ModalTitle(props: { children: React.ReactNode }) {
  return useIsDrawer() ? (
    <DrawerTitle {...props} />
  ) : (
    <DialogTitle {...props} />
  );
}

function ModalDescription(props: { children: React.ReactNode }) {
  return useIsDrawer() ? (
    <DrawerDescription {...props} />
  ) : (
    <DialogDescription {...props} />
  );
}

/** The part that scrolls when a drawer is taller than the screen. */
function ModalBody({ children }: { children: React.ReactNode }) {
  return useIsDrawer() ? (
    <div className="min-h-0 overflow-y-auto overscroll-contain p-4 pb-1">
      {children}
    </div>
  ) : (
    children
  );
}

function ModalFooter(props: { children: React.ReactNode }) {
  return useIsDrawer() ? (
    <DrawerFooter className="flex-row pt-3 pb-0 *:h-11 *:flex-1" {...props} />
  ) : (
    <DialogFooter {...props} />
  );
}

export {
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
};
