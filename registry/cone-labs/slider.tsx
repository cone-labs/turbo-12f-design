"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { buttonVariants } from "@/registry/cone-labs/button";
import { cn } from "@/registry/cone-labs/lib/utils";

export type SliderProps = Omit<React.ComponentProps<typeof SliderPrimitive.Root>, "className"> & {
	className?: string;
	/** Names every thumb. For a range, prefer `getAriaLabel` so each thumb gets its own name. */
	"aria-label"?: string;
	/** Id of the visible label that names every thumb. */
	"aria-labelledby"?: string;
	/** Name for the thumb at `index`, e.g. `(i) => (i === 0 ? "Minimum price" : "Maximum price")`. */
	getAriaLabel?: (index: number) => string;
};

function Slider({
	className = "",
	defaultValue = undefined,
	value = undefined,
	min = 0,
	max = 100,
	"aria-label": ariaLabel,
	"aria-labelledby": ariaLabelledBy,
	getAriaLabel,
	...props
}: SliderProps) {
	const _values = React.useMemo(
		// `typeof` keeps readonly arrays typed; Array.isArray widens them to `any[]`.
		() =>
			typeof value === "object"
				? value
				: typeof defaultValue === "object"
					? defaultValue
					: [min, max],
		[value, defaultValue, min, max],
	);

	return (
		<SliderPrimitive.Root
			className="w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40"
			data-slot="slider"
			defaultValue={defaultValue}
			value={value}
			min={min}
			max={max}
			thumbAlignment="edge"
			{...props}
		>
			<SliderPrimitive.Control
				className={cn(
					"relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:min-h-40",
					className,
				)}
			>
				<SliderPrimitive.Track
					data-slot="slider-track"
					className={cn(
						"bg-muted relative grow select-none overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
					)}
				>
					<SliderPrimitive.Indicator
						data-slot="slider-range"
						className="racing-line absolute select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
					/>
				</SliderPrimitive.Track>
				{Array.from({ length: _values.length }, (_, index) => (
					<SliderPrimitive.Thumb
						data-slot="slider-thumb"
						key={index}
						// Base UI names the thumb's range input only from Thumb props, not Root's.
						aria-label={ariaLabel}
						aria-labelledby={ariaLabelledBy}
						getAriaLabel={getAriaLabel}
						className={cn(
							// The focused range input is clipped, so the thumb draws its ring. outline-solid
							// undoes the button base's outline-none, which would otherwise zero the style.
							"border-primary size-4 border bg-background shadow-xs hover:ring-4 hover:ring-ring/30 block shrink-0 select-none disabled:opacity-50 has-[:focus-visible]:outline-solid has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
							buttonVariants({
								variant: "raised",
								size: "icon-xs",
								animation: "none",
								className:
									"rounded-full squircle-none transition-[color,background-color,border-color,box-shadow] spring-effects-fast motion-reduce:transition-none",
							}),
						)}
					/>
				))}
			</SliderPrimitive.Control>
		</SliderPrimitive.Root>
	);
}

Slider.displayName = "Slider";

export { Slider };
