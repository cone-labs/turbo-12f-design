"use client";

import * as React from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import type { VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import type { buttonVariants } from "@/registry/optics/button";

const DEFAULT_DELAY = 400;

const TooltipProviderContext = React.createContext(false);

export type TooltipProviderProps = React.ComponentProps<typeof TooltipPrimitive.Provider> & {
	/** @deprecated Use `delay`. */
	delayDuration?: number;
	/** @deprecated Use `timeout`. */
	skipDelayDuration?: number;
};

function TooltipProvider({
	delay = DEFAULT_DELAY,
	delayDuration = undefined,
	timeout = undefined,
	skipDelayDuration = undefined,
	...props
}: TooltipProviderProps) {
	return (
		<TooltipProviderContext.Provider value={true}>
			<TooltipPrimitive.Provider
				delay={delayDuration ?? delay}
				timeout={timeout ?? skipDelayDuration}
				{...props}
			/>
		</TooltipProviderContext.Provider>
	);
}

export type TooltipProps = React.ComponentProps<typeof TooltipPrimitive.Root> & {
	/** Open delay in ms for this tooltip. Overrides the provider's delay. */
	delay?: number;
};

// Base UI owns open and close: hover, focus, blur and Escape. The registry only supplies the default delay.
function Tooltip({ delay = undefined, ...props }: TooltipProps) {
	const hasProvider = React.useContext(TooltipProviderContext);
	const root = <TooltipPrimitive.Root {...props} />;

	if (hasProvider && delay === undefined) {
		return root;
	}

	return <TooltipProvider delay={delay ?? DEFAULT_DELAY}>{root}</TooltipProvider>;
}

export type TooltipTriggerProps = React.ComponentProps<typeof TooltipPrimitive.Trigger>;

function TooltipTrigger(props: TooltipTriggerProps) {
	return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

export type TooltipContentProps = Omit<
	React.ComponentProps<typeof TooltipPrimitive.Popup>,
	"className"
> &
	Pick<
		React.ComponentProps<typeof TooltipPrimitive.Positioner>,
		"align" | "alignOffset" | "side" | "sideOffset"
	> & {
		className?: string;
		/** @deprecated No effect. Tooltips use one surface style. */
		variant?: VariantProps<typeof buttonVariants>["variant"];
	};

function TooltipContent({
	className = "",
	side = "top",
	sideOffset = 4,
	align = "center",
	alignOffset = 0,
	variant: _variant,
	children = null,
	...props
}: TooltipContentProps) {
	return (
		<TooltipPrimitive.Portal>
			<TooltipPrimitive.Positioner
				align={align}
				alignOffset={alignOffset}
				side={side}
				sideOffset={sideOffset}
				className="isolate z-50"
			>
				<TooltipPrimitive.Popup
					data-slot="tooltip-content"
					className={cn(
						"data-open:animate-in data-open:fade-in-0 data-open:zoom-in-97 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-97 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 duration-150 data-closed:duration-100 relative z-50 w-fit max-w-[min(20rem,calc(100vw-1.5rem))] origin-(--transform-origin) rounded-md border border-border bg-background px-3 py-1.5 text-xs/relaxed text-foreground shadow-md text-start whitespace-normal [overflow-wrap:anywhere] **:data-[slot=kbd]:rounded-md dark:bg-sidebar",
						className,
					)}
					{...props}
				>
					{/* Scroll inside so the arrow, which sits outside the box, isn't clipped. */}
					<div className="flex max-h-[min(24rem,calc(100dvh-2rem))] flex-col gap-2 overflow-y-auto overscroll-contain">
						{children}
					</div>

					<TooltipPrimitive.Arrow className="size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-background fill-background dark:bg-sidebar dark:fill-sidebar z-40 data-[side=bottom]:top-1 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" />
				</TooltipPrimitive.Popup>
			</TooltipPrimitive.Positioner>
		</TooltipPrimitive.Portal>
	);
}

Tooltip.displayName = "Tooltip";
TooltipTrigger.displayName = "TooltipTrigger";
TooltipContent.displayName = "TooltipContent";
TooltipProvider.displayName = "TooltipProvider";

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
