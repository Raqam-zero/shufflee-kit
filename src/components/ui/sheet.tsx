"use client";

import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { CloseModalIcon } from "@/components/icons/ShuffleIcons";

const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetClose = SheetPrimitive.Close;
const SheetPortal = SheetPrimitive.Portal;

const SheetOverlay = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className = "", ...props }, ref) => (
  <SheetPrimitive.Overlay
    ref={ref}
    className={`fixed inset-0 z-[190] bg-black/35 backdrop-blur-[1px] animate-fade-in ${className}`}
    {...props}
  />
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;

type SheetSide = "top" | "bottom" | "left" | "right";

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content> {
  side?: SheetSide;
  backdropClassName?: string;
  onBackdropClick?: () => void;
  showCloseButton?: boolean;
  closeButtonClassName?: string;
}

const SHEET_SIDE_CLASSES: Record<SheetSide, string> = {
  top: "inset-x-0 top-0 border-b",
  bottom: "inset-x-0 bottom-0 border-t",
  left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-md sheet-content-left",
  right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-md",
};

const SheetContent = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(
  (
    {
      side = "right",
      className = "",
      backdropClassName = "fixed inset-y-0 left-[196px] lg:left-[224px] xl:left-[244px] right-0 z-[190] bg-black/25 backdrop-blur-[1px] animate-fade-in",
      onBackdropClick,
      showCloseButton = true,
      closeButtonClassName = "",
      children,
      ...props
    },
    ref
  ) => (
    <SheetPortal>
      <div onClick={onBackdropClick} className={backdropClassName} />
      <SheetPrimitive.Content
        ref={ref}
        className={`fixed z-[200] flex flex-col gap-4 p-6 shadow-xl transition ease-in-out focus:outline-none data-[state=closed]:pointer-events-none ${SHEET_SIDE_CLASSES[side]} ${className}`}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            aria-label="Close"
            className={`absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#3758F9] ${closeButtonClassName}`}
          >
            <CloseModalIcon width={15} height={15} />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
);
SheetContent.displayName = SheetPrimitive.Content.displayName;

function SheetHeader({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex flex-col space-y-1.5 text-left ${className}`}
      {...props}
    />
  );
}

function SheetFooter({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 ${className}`}
      {...props}
    />
  );
}

const SheetTitle = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className = "", ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={`text-lg font-semibold leading-none tracking-tight ${className}`}
    {...props}
  />
));
SheetTitle.displayName = SheetPrimitive.Title.displayName;

const SheetDescription = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className = "", ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={`text-sm ${className}`}
    {...props}
  />
));
SheetDescription.displayName = SheetPrimitive.Description.displayName;

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
