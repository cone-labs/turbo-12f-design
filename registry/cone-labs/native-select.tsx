import type * as React from "react";
import { ChevronDownIcon } from "lucide-react";

import { cn } from "@/registry/cone-labs/lib/utils";

export type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
	size?: "sm" | "default";
};

function NativeSelect({ className = "", size = "default", ...props }: NativeSelectProps) {
	return (
		<div
			className={cn(
				"group/native-select relative w-fit has-[select:disabled]:opacity-50",
				className,
			)}
			data-slot="native-select-wrapper"
			data-size={size}
		>
			<select
				data-slot="native-select"
				data-size={size}
				className="min-h-9 w-full min-w-0 appearance-none rounded-md border border-input bg-background py-1.5 pe-7 ps-2 text-base md:text-sm/relaxed transition-colors outline-none select-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground focus-visible:border-ring aria-invalid:border-destructive aria-invalid:ring-[2px] aria-invalid:ring-destructive/20 data-[size=sm]:min-h-7 data-[size=sm]:py-1 data-[size=sm]:rounded-[min(var(--radius-md),8px)] md:data-[size=sm]:text-xs/relaxed dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
				{...props}
			/>
			<ChevronDownIcon
				className="pointer-events-none absolute top-1/2 inset-e-2 size-3.5 -translate-y-1/2 text-muted-foreground select-none group-data-[size=sm]/native-select:size-3"
				aria-hidden="true"
				data-slot="native-select-icon"
			/>
		</div>
	);
}

function NativeSelectOption({ className = "", ...props }: React.ComponentProps<"option">) {
	return (
		<option
			data-slot="native-select-option"
			className={cn("bg-[Canvas] text-[CanvasText]", className)}
			{...props}
		/>
	);
}

function NativeSelectOptGroup({ className = "", ...props }: React.ComponentProps<"optgroup">) {
	return (
		<optgroup
			data-slot="native-select-optgroup"
			className={cn("bg-[Canvas] text-[CanvasText]", className)}
			{...props}
		/>
	);
}

NativeSelect.displayName = "NativeSelect";
NativeSelectOption.displayName = "NativeSelectOption";
NativeSelectOptGroup.displayName = "NativeSelectOptGroup";

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
