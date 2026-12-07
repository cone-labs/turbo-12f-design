import type * as React from "react";
import { BookmarkIcon } from "lucide-react";

import { cn } from "@/registry/cone-labs/lib/utils";
import { Button } from "@/registry/cone-labs/button";
import { Marker, MarkerContent, MarkerIcon } from "@/registry/cone-labs/marker";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/cone-labs/tooltip";

export type CheckpointProps = React.ComponentProps<typeof Marker>;

function Checkpoint({ className = "", variant = "separator", ...props }: CheckpointProps) {
	return <Marker data-slot="checkpoint" variant={variant} className={cn(className)} {...props} />;
}

export type CheckpointIconProps = React.ComponentProps<typeof MarkerIcon>;

function CheckpointIcon({ className = "", children, ...props }: CheckpointIconProps) {
	return (
		<MarkerIcon data-slot="checkpoint-icon" className={cn(className)} {...props}>
			{children ?? <BookmarkIcon />}
		</MarkerIcon>
	);
}

export type CheckpointLabelProps = React.ComponentProps<typeof MarkerContent>;

function CheckpointLabel({ className = "", ...props }: CheckpointLabelProps) {
	return (
		<MarkerContent
			data-slot="checkpoint-label"
			className={cn("inline-flex items-center gap-2", className)}
			{...props}
		/>
	);
}

export type CheckpointTriggerProps = React.ComponentProps<typeof Button> & {
	/** Shown in a Tooltip (reachable by keyboard and touch), not a native `title`. */
	tooltip?: string;
};

function CheckpointTrigger({
	className = "",
	size = "xs",
	variant = "outline",
	type = "button",
	tooltip,
	children = "Restore checkpoint",
	...props
}: CheckpointTriggerProps) {
	const button = (
		<Button
			data-slot="checkpoint-trigger"
			type={type}
			size={size}
			variant={variant}
			className={cn(className)}
			{...props}
		>
			{children}
		</Button>
	);

	if (tooltip === undefined) {
		return button;
	}

	return (
		<Tooltip>
			<TooltipTrigger render={button} />
			<TooltipContent>{tooltip}</TooltipContent>
		</Tooltip>
	);
}

Checkpoint.displayName = "Checkpoint";
CheckpointIcon.displayName = "CheckpointIcon";
CheckpointTrigger.displayName = "CheckpointTrigger";
CheckpointLabel.displayName = "CheckpointLabel";

export { Checkpoint, CheckpointIcon, CheckpointTrigger, CheckpointLabel };
