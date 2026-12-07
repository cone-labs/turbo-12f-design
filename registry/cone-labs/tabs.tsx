"use client";

import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { motion } from "motion/react";
import type { HTMLMotionProps, Transition } from "motion/react";

import {
	Highlight,
	HighlightItem,
} from "@/registry/cone-labs/helpers/primitives/effects/highlight";
import type {
	HighlightProps,
	HighlightItemProps,
} from "@/registry/cone-labs/helpers/primitives/effects/highlight";
import { getStrictContext } from "@/registry/cone-labs/lib/get-strict-context";
import { useControlledState } from "@/registry/cone-labs/hooks/use-controlled-state";
import { cn } from "@/registry/cone-labs/lib/utils";

type TabsContextType = {
	value: string | undefined;
	setValue: (value: string, eventDetails: BaseTabs.Root.ChangeEventDetails) => void;
};

type TabsListVariant = "default" | "outline" | "underline";

type TabsVariantContextType = {
	variant: TabsListVariant;
};

const [TabsProvider, useTabs] = getStrictContext<TabsContextType>("TabsContext");

const [TabsVariantProvider, useTabsVariant] =
	getStrictContext<TabsVariantContextType>("TabsVariantContext");

type PrimitiveTabsProps = Omit<
	React.ComponentProps<typeof BaseTabs.Root>,
	"value" | "defaultValue" | "onValueChange"
> & {
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string, eventDetails: BaseTabs.Root.ChangeEventDetails) => void;
};

function PrimitiveTabs(props: PrimitiveTabsProps) {
	const [value, setValue] = useControlledState<string, [BaseTabs.Root.ChangeEventDetails]>({
		value: props.value,
		defaultValue: props.defaultValue,
		onChange: props.onValueChange,
	});

	return (
		<TabsProvider value={{ value, setValue }}>
			<BaseTabs.Root data-slot="tabs" {...props} onValueChange={setValue} />
		</TabsProvider>
	);
}

type PrimitiveTabsHighlightProps = {
	[
		K in keyof HighlightProps<string> as K extends "value" | "controlledItems" | "click" ? never : K
	]: HighlightProps<string>[K];
};

// Tab switches are frequent and arrow-key driven, so the indicator moves to the new tab at once.
const INSTANT: Transition = { duration: 0 };

function PrimitiveTabsHighlight({ transition = INSTANT, ...props }: PrimitiveTabsHighlightProps) {
	const { value } = useTabs();

	return (
		<Highlight
			data-slot="tabs-highlight"
			controlledItems
			value={value}
			transition={transition}
			click={false}
			{...props}
		/>
	);
}

function PrimitiveTabsList(props: React.ComponentProps<typeof BaseTabs.List>) {
	return <BaseTabs.List data-slot="tabs-list" {...props} />;
}

function PrimitiveTabsHighlightItem(props: HighlightItemProps) {
	return <HighlightItem data-slot="tabs-highlight-item" {...props} />;
}

type PrimitiveTabsTabProps = Omit<React.ComponentProps<typeof BaseTabs.Tab>, "value"> & {
	value?: string;
};

function PrimitiveTabsTab({ value = "", ...props }: PrimitiveTabsTabProps) {
	return <BaseTabs.Tab data-slot="tabs-tab" value={value} {...props} />;
}

type PrimitiveTabsPanelProps = Omit<HTMLMotionProps<"div">, "children"> & {
	children?: React.ReactNode;
	value?: string;
	keepMounted?: boolean;
	/** @deprecated Panels switch without animation; this is ignored. */
	transition?: Transition;
};

// Panels switch at once: tabs are used too often for a cross-fade to read as anything but delay.
function PrimitiveTabsPanel({
	value = "",
	keepMounted = false,
	transition: _transition,
	...props
}: PrimitiveTabsPanelProps) {
	return (
		<BaseTabs.Panel
			render={<motion.div data-slot="tabs-panel" {...props} />}
			keepMounted={keepMounted}
			value={value}
		/>
	);
}

type TabsPanelsAutoProps = Omit<HTMLMotionProps<"div">, "children"> & {
	/** @deprecated The container no longer animates its height; both modes render the same. */
	mode?: "auto-height";
	children?: React.ReactNode;
	/** @deprecated The container no longer animates its height; this is ignored. */
	transition?: Transition;
	/** @deprecated Ignored; the container always renders a `div`. */
	render?: React.ReactElement<{ children?: React.ReactNode }>;
};

type TabsPanelsLayoutProps = Omit<HTMLMotionProps<"div">, "children"> & {
	/** @deprecated The container no longer animates its size; both modes render the same. */
	mode: "layout";
	children?: React.ReactNode;
	/** @deprecated The container no longer animates its size; this is ignored. */
	transition?: Transition;
};

export type TabsPanelsProps = TabsPanelsAutoProps | TabsPanelsLayoutProps;

function isAutoMode(props: TabsPanelsProps): props is TabsPanelsAutoProps {
	return !props.mode || props.mode === "auto-height";
}

// The container takes each panel's height at once instead of animating to it.
const PrimitiveTabsPanels: React.FC<TabsPanelsProps> = (props) => {
	if (isAutoMode(props)) {
		const {
			children = null,
			mode: _mode,
			transition: _transition,
			render: _render,
			...rest
		} = props;
		return (
			<motion.div data-slot="tabs-panels" {...rest}>
				{children}
			</motion.div>
		);
	}

	const { children = null, mode: _mode, transition: _transition, ...rest } = props;
	return (
		<motion.div data-slot="tabs-panels" {...rest}>
			{children}
		</motion.div>
	);
};

export type TabsProps = Omit<PrimitiveTabsProps, "className"> & {
	className?: string;
};

function Tabs({ className = "", ...props }: TabsProps) {
	return <PrimitiveTabs className={cn("flex flex-col gap-2", className)} {...props} />;
}

export type TabsListProps = Omit<React.ComponentProps<typeof PrimitiveTabsList>, "className"> & {
	className?: string;
	variant?: TabsListVariant;
};

function TabsList({ className = "", variant = "default", ...props }: TabsListProps) {
	const highlightStyles: Record<TabsListVariant, string> = {
		default:
			"absolute z-0 inset-0 border border-input rounded-md bg-background dark:bg-input/30 shadow-sm",
		outline: "absolute z-0 inset-0 border border-input rounded-md dark:bg-input/30",
		underline: "absolute z-0 -bottom-0.25 inset-s-0 inset-e-0 h-0.5 bg-foreground",
	};

	const listStyles: Record<TabsListVariant, string> = {
		default:
			"bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
		outline:
			"bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
		underline: "inline-flex h-9 w-fit items-center justify-center gap-1 border-b border-border",
	};

	return (
		<TabsVariantProvider value={{ variant }}>
			<PrimitiveTabsHighlight className={highlightStyles[variant]}>
				<PrimitiveTabsList className={cn(listStyles[variant], className)} {...props} />
			</PrimitiveTabsHighlight>
		</TabsVariantProvider>
	);
}

export type TabsTabProps = Omit<PrimitiveTabsTabProps, "className"> & {
	className?: string;
};

function TabsTab({ className = "", value = "", ...props }: TabsTabProps) {
	const { variant } = useTabsVariant();

	const triggerStyles: Record<TabsListVariant, string> = {
		default:
			"data-[selected]:text-foreground focus-visible:border-ring text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md w-full px-2 py-1 text-sm font-medium whitespace-nowrap transition-colors duration-150 ease-out disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		outline:
			"data-[selected]:text-foreground focus-visible:border-ring text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md w-full px-2 py-1 text-sm font-medium whitespace-nowrap transition-colors duration-150 ease-out disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		underline:
			"data-[selected]:text-foreground text-muted-foreground inline-flex h-full flex-1 items-center justify-center gap-1.5 w-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 ease-out disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	};

	return (
		<PrimitiveTabsHighlightItem value={value} className="flex-1">
			<PrimitiveTabsTab
				value={value}
				className={cn(triggerStyles[variant], className)}
				{...props}
			/>
		</PrimitiveTabsHighlightItem>
	);
}

const TabsTrigger = TabsTab;
const TabsPanels = PrimitiveTabsPanels;
const TabsContents = PrimitiveTabsPanels;

export type TabsPanelProps = Omit<PrimitiveTabsPanelProps, "className"> & {
	className?: string;
};

const TabsPanel = ({ className = "", ...props }: TabsPanelProps) => (
	<PrimitiveTabsPanel className={cn("flex-1 outline-none", className)} {...props} />
);
const TabsContent = TabsPanel;

Tabs.displayName = "Tabs";
TabsList.displayName = "TabsList";
TabsTab.displayName = "TabsTab";
TabsTrigger.displayName = "TabsTrigger";
TabsPanels.displayName = "TabsPanels";
TabsContents.displayName = "TabsContents";
TabsPanel.displayName = "TabsPanel";
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTab, TabsTrigger, TabsPanels, TabsContents, TabsPanel, TabsContent };
