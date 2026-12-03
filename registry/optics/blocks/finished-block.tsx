import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type * as React from "react";
import { cn } from "@/lib/utils";

function CheckeredFlagIcon() {
	return (
		<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-4 shrink-0">
			<path d="M2.75 2a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-1.5 0V2.75A.75.75 0 0 1 2.75 2Z" />
			<rect
				x="4"
				y="2.5"
				width="10"
				height="7"
				rx="0.75"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.2"
			/>
			<rect x="4" y="2.5" width="2.5" height="3.5" />
			<rect x="9" y="2.5" width="2.5" height="3.5" />
			<rect x="6.5" y="6" width="2.5" height="3.5" />
			<rect x="11.5" y="6" width="2.5" height="3.5" />
		</svg>
	);
}

function FinishedBlock({ className = "", children, ...props }: React.ComponentProps<"section">) {
	return (
		<section
			data-slot="finished-block"
			className={cn(
				"bg-card/60 border-border/80 relative overflow-hidden rounded-xl border",
				className,
			)}
			{...props}
		>
			<div
				aria-hidden="true"
				data-slot="finished-block-strip"
				className="chequered-line border-border/70 box-content h-2 w-full border-b"
			/>
			<div data-slot="finished-block-body" className="space-y-1 px-4 pt-3.5 pb-2.5">
				{children}
			</div>
		</section>
	);
}

type FinishedBlockHeaderState = {
	slot: string;
};

export type FinishedBlockHeaderProps = Omit<
	useRender.ComponentProps<"h2">,
	"className" | "render"
> & {
	className?: string;
	render?: useRender.RenderProp<FinishedBlockHeaderState>;
};

function FinishedBlockHeader({
	className = "",
	render = undefined,
	...props
}: FinishedBlockHeaderProps) {
	return useRender({
		defaultTagName: "h2",
		props: mergeProps<"h2">(
			{
				className: cn("flex items-center gap-2 pb-1 text-base font-semibold", className),
			},
			props,
		),
		render,
		state: {
			slot: "finished-block-header",
		},
	});
}

function FinishedBlockIcon({ className = "", children, ...props }: React.ComponentProps<"span">) {
	return (
		<span
			data-slot="finished-block-icon"
			aria-hidden="true"
			className={cn(
				"text-foreground inline-flex size-4 shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
				className,
			)}
			{...props}
		>
			{children ?? <CheckeredFlagIcon />}
		</span>
	);
}

function FinishedBlockTitle({ className = "", ...props }: React.ComponentProps<"span">) {
	return (
		<span
			data-slot="finished-block-title"
			className={cn("min-w-0 truncate", className)}
			{...props}
		/>
	);
}

function FinishedBlockCount({ className = "", ...props }: React.ComponentProps<"span">) {
	return (
		<span
			data-slot="finished-block-count"
			className={cn("text-muted-foreground text-sm font-normal tabular-nums", className)}
			{...props}
		/>
	);
}

function FinishedBlockList({ className = "", ...props }: React.ComponentProps<"ul">) {
	return <ul data-slot="finished-block-list" className={cn("space-y-0.5", className)} {...props} />;
}

type FinishedBlockItemState = {
	slot: string;
};

export type FinishedBlockItemProps = Omit<
	useRender.ComponentProps<"div">,
	"className" | "render"
> & {
	className?: string;
	render?: useRender.RenderProp<FinishedBlockItemState>;
};

function FinishedBlockItem({
	className = "",
	render = undefined,
	...props
}: FinishedBlockItemProps) {
	const row = useRender({
		defaultTagName: "div",
		props: mergeProps<"div">(
			{
				className: cn(
					"hover:bg-accent/40 text-muted-foreground hover:text-foreground -mx-2 flex items-baseline gap-2 rounded-lg px-2 py-2 text-sm outline-none transition-colors",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "finished-block-row",
		},
	});

	return <li data-slot="finished-block-item">{row}</li>;
}

FinishedBlock.displayName = "FinishedBlock";
FinishedBlockHeader.displayName = "FinishedBlockHeader";
FinishedBlockIcon.displayName = "FinishedBlockIcon";
FinishedBlockTitle.displayName = "FinishedBlockTitle";
FinishedBlockCount.displayName = "FinishedBlockCount";
FinishedBlockList.displayName = "FinishedBlockList";
FinishedBlockItem.displayName = "FinishedBlockItem";

export {
	FinishedBlock,
	FinishedBlockHeader,
	FinishedBlockIcon,
	FinishedBlockTitle,
	FinishedBlockCount,
	FinishedBlockList,
	FinishedBlockItem,
};
