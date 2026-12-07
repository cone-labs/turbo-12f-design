"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { buttonVariants } from "@/registry/cone-labs/button";
import { cn } from "@/registry/cone-labs/lib/utils";
import { CircleIcon } from "lucide-react";

function RadioGroup<Value = unknown>({
	className = "",
	...props
}: Omit<RadioGroupPrimitive.Props<Value>, "className"> & {
	className?: string;
}) {
	return (
		<RadioGroupPrimitive
			data-slot="radio-group"
			className={cn("grid gap-3 w-full", className)}
			{...props}
		/>
	);
}

function RadioGroupItem<Value = unknown>({
	className = "",
	...props
}: Omit<RadioPrimitive.Root.Props<Value>, "className"> & {
	className?: string;
}) {
	return (
		<RadioPrimitive.Root
			data-slot="radio-group-item"
			// A native <button> carries the id, so a sibling <Label htmlFor> names it the platform way.
			nativeButton
			render={<button type="button" />}
			className={cn(
				buttonVariants({ variant: "outline", size: null }),
				// The 16px box and 40×32 hit area match Checkbox; data-checked fills it.
				"border-input text-primary dark:bg-input/30 focus-visible:border-ring aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 data-checked:bg-primary data-checked:border-primary flex size-4 rounded-full squircle-none transition-none aria-invalid:ring-[2px] group/radio-group-item peer relative aspect-square shrink-0 border outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:opacity-50",
				className,
			)}
			{...props}
		>
			<RadioPrimitive.Indicator
				data-slot="radio-group-indicator"
				className={cn(
					"group-aria-invalid/radio-group-item:text-destructive flex size-4 p-4 items-center justify-center text-primary-foreground",
				)}
			>
				<CircleIcon className="absolute top-1/2 left-1/2 size-2.5! -translate-x-1/2 -translate-y-1/2 fill-current" />
			</RadioPrimitive.Indicator>
		</RadioPrimitive.Root>
	);
}

RadioGroup.displayName = "RadioGroup";
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };
