/**
 * Sheet — shadcn-style wrapper on Base UI Dialog.
 * Behaviour (focus trap, Escape, scroll lock) comes from Base UI; look comes from tokens.
 */
import { Dialog } from "@base-ui/react/dialog";
import type * as React from "react";
import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;
export const SheetTitle = Dialog.Title;

export function SheetContent({ className, children, ...props }: React.ComponentProps<typeof Dialog.Popup>) {
	return (
		<Dialog.Portal>
			<Dialog.Backdrop className="fixed inset-0 z-40 bg-foreground/40 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
			<Dialog.Popup
				className={cn(
					"fixed inset-y-0 right-0 z-50 flex w-4/5 max-w-xs flex-col gap-6 bg-background p-6 shadow-fabric transition-transform duration-200 ease-out data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full",
					className,
				)}
				{...props}
			>
				{children}
			</Dialog.Popup>
		</Dialog.Portal>
	);
}
