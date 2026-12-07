"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import * as React from "react";
import { cn } from "@/registry/cone-labs/lib/utils";
import { CheckIcon, MinusIcon } from "lucide-react";
import { buttonVariants } from "@/registry/cone-labs/button";

export type CheckboxProps = Omit<
	React.ComponentProps<typeof CheckboxPrimitive.Root>,
	"className"
> & {
	className?: string;
	/** @deprecated Has no effect. */
	variant?: string;
	/** @deprecated Has no effect. */
	variantChecked?: string;
	/** @deprecated Has no effect. */
	variantUnchecked?: string;
};

function Checkbox({
	className = "",
	variant: _variant = "black",
	variantChecked: _variantChecked = undefined,
	variantUnchecked: _variantUnchecked = undefined,
	checked = undefined,
	defaultChecked = false,
	onCheckedChange = undefined,
	...props
}: CheckboxProps) {
	const [isChecked, setIsChecked] = React.useState(checked ?? defaultChecked ?? false);

	// Follow the controlled value: adjust state while rendering rather than in an effect.
	const [previousChecked, setPreviousChecked] = React.useState(checked);
	if (checked !== previousChecked) {
		setPreviousChecked(checked);
		if (checked !== undefined) {
			setIsChecked(checked);
		}
	}

	const handleCheckedChange = (
		newChecked: boolean,
		eventDetails: CheckboxPrimitive.Root.ChangeEventDetails,
	) => {
		setIsChecked(newChecked);
		onCheckedChange?.(newChecked, eventDetails);
	};

	return (
		<CheckboxPrimitive.Root
			data-slot="checkbox"
			// A native <button> carries the id, so a sibling <Label htmlFor> names it the platform way.
			nativeButton
			render={<button type="button" />}
			className={cn(
				buttonVariants({
					variant: isChecked ? "default" : "outline",
					size: "icon-sm",
					className:
						"border-input dark:bg-input/30 data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary data-checked:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground dark:data-indeterminate:bg-primary data-indeterminate:border-primary aria-invalid:aria-checked:border-primary aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 focus-visible:border-ring aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 flex size-4 items-center justify-center rounded-[4px] border transition-colors duration-150 ease-out group-has-disabled/field:opacity-50 aria-invalid:ring-[2px] peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:opacity-50",
				}),
				className,
			)}
			checked={checked ?? isChecked}
			onCheckedChange={handleCheckedChange}
			{...props}
		>
			{/* Base UI renders the indicator when checked or indeterminate, so the glyph follows the state. */}
			<CheckboxPrimitive.Indicator
				data-slot="checkbox-indicator"
				className="group/indicator [&>svg]:size-3.5 grid place-content-center text-current animate-in fade-in-0 duration-150 ease-out"
			>
				<CheckIcon className="group-data-indeterminate/indicator:hidden" />
				<MinusIcon className="hidden group-data-indeterminate/indicator:block" />
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);
}

Checkbox.displayName = "Checkbox";

export { Checkbox };
