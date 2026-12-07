"use client";

import type * as React from "react";
import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";

import { cn } from "@/registry/cone-labs/lib/utils";

type HoverCardProps = React.ComponentProps<typeof PreviewCardPrimitive.Root> & {
	/** @deprecated No effect. Set `delay` on `HoverCardTrigger`. */
	delay?: number;
};

// Base UI owns open and close, including Escape and blur. The content is not reachable by keyboard or touch, so
// keep it to non-interactive previews; anything with controls belongs in a Popover with `openOnHover`.
function HoverCard({ delay: _delay, ...props }: HoverCardProps) {
	return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />;
}

type HoverCardTriggerProps = React.ComponentProps<typeof PreviewCardPrimitive.Trigger>;

function HoverCardTrigger(props: HoverCardTriggerProps) {
	return <PreviewCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />;
}

type HoverCardContentProps = Omit<
	React.ComponentProps<typeof PreviewCardPrimitive.Popup>,
	"className"
> &
	Pick<
		React.ComponentProps<typeof PreviewCardPrimitive.Positioner>,
		"align" | "alignOffset" | "side" | "sideOffset"
	> & {
		className?: string;
	};

function HoverCardContent({
	className = "",
	side = "bottom",
	sideOffset = 4,
	align = "center",
	alignOffset = 4,
	...props
}: HoverCardContentProps) {
	return (
		<PreviewCardPrimitive.Portal data-slot="hover-card-portal">
			<PreviewCardPrimitive.Positioner
				align={align}
				alignOffset={alignOffset}
				side={side}
				sideOffset={sideOffset}
				className="isolate z-50"
			>
				<PreviewCardPrimitive.Popup
					data-slot="hover-card-content"
					className={cn(
						"data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-97 data-open:zoom-in-97 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 bg-popover text-popover-foreground w-72 rounded-lg p-2.5 text-xs/relaxed shadow-md ring-1 duration-150 data-closed:duration-100 ease-out z-50 max-h-(--available-height) overflow-y-auto overscroll-contain origin-(--transform-origin) outline-hidden",
						className,
					)}
					{...props}
				/>
			</PreviewCardPrimitive.Positioner>
		</PreviewCardPrimitive.Portal>
	);
}

HoverCard.displayName = "HoverCard";
HoverCardTrigger.displayName = "HoverCardTrigger";
HoverCardContent.displayName = "HoverCardContent";

export { HoverCard, HoverCardTrigger, HoverCardContent };
