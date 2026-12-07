"use client";

import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { HTMLMotionProps, Transition } from "motion/react";
import { ChevronDownIcon } from "lucide-react";

import { getStrictContext } from "@/registry/cone-labs/lib/get-strict-context";
import { useControlledState } from "@/registry/cone-labs/hooks/use-controlled-state";
import { spring } from "@/registry/cone-labs/lib/motion";
import { cn } from "@/registry/cone-labs/lib/utils";

type AccordionContextType = {
	value: BaseAccordion.Root.Props["value"];
	setValue: (
		value: BaseAccordion.Root.Value,
		eventDetails: BaseAccordion.Root.ChangeEventDetails,
	) => void;
};

type AccordionItemContextType = {
	isOpen: boolean;
	setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

// Travel (y) moves on the spatial spring. Height and the mask change layout and paint every frame, so they take the
// effects spring: no overshoot, shorter. Opacity never bounces.
const panelSpring: Transition = {
	...spring("effects-default"),
	y: spring("spatial-default"),
	opacity: spring("effects-default"),
};

const [AccordionProvider, useAccordion] =
	getStrictContext<AccordionContextType>("AccordionContext");

const [AccordionItemProvider, useAccordionItem] =
	getStrictContext<AccordionItemContextType>("AccordionItemContext");

export type AccordionProps = React.ComponentProps<typeof BaseAccordion.Root> & {
	collapsible?: boolean;
	type?: "single" | "multiple";
};

function PrimitiveAccordion({
	collapsible: _collapsible = false,
	type: _type,
	...props
}: AccordionProps) {
	const [value, setValue] = useControlledState<
		BaseAccordion.Root.Value,
		[BaseAccordion.Root.ChangeEventDetails]
	>({
		value: props.value,
		defaultValue: props.defaultValue,
		onChange: props.onValueChange,
	});

	return (
		<AccordionProvider value={{ value, setValue }}>
			<BaseAccordion.Root data-slot="accordion" {...props} onValueChange={setValue} />
		</AccordionProvider>
	);
}

export type AccordionItemProps = Omit<
	React.ComponentProps<typeof BaseAccordion.Item>,
	"className"
> & {
	className?: string;
};

function PrimitiveAccordionItem(props: React.ComponentProps<typeof BaseAccordion.Item>) {
	const { value } = useAccordion();
	const open = value?.includes(props.value) ?? false;
	const [isOpen, setIsOpen] = React.useState(open);
	// Follow the accordion's value: reset while rendering when it (or this item) changes, not in an effect.
	const [synced, setSynced] = React.useState<{ value: unknown; item: unknown }>({
		value,
		item: props.value,
	});
	if (synced.value !== value || synced.item !== props.value) {
		setSynced({ value, item: props.value });
		setIsOpen(open);
	}

	return (
		<AccordionItemProvider value={{ isOpen, setIsOpen }}>
			<BaseAccordion.Item data-slot="accordion-item" {...props} />
		</AccordionItemProvider>
	);
}

function PrimitiveAccordionHeader(props: React.ComponentProps<typeof BaseAccordion.Header>) {
	return <BaseAccordion.Header data-slot="accordion-header" {...props} />;
}

function PrimitiveAccordionTrigger(props: React.ComponentProps<typeof BaseAccordion.Trigger>) {
	return <BaseAccordion.Trigger data-slot="accordion-trigger" {...props} />;
}

type PrimitiveAccordionPanelProps = Omit<HTMLMotionProps<"div">, "children"> &
	Pick<React.ComponentProps<typeof BaseAccordion.Panel>, "hiddenUntilFound"> & {
		transition?: Transition;
		keepRendered?: boolean;
		children?: React.ReactNode;
	};

function PrimitiveAccordionPanel({
	transition = panelSpring,
	hiddenUntilFound,
	keepRendered = false,
	...props
}: PrimitiveAccordionPanelProps) {
	const { isOpen } = useAccordionItem();
	// Under reduced motion the panel opens in place with a short fade: no travel, no growing height.
	const reduceMotion = useReducedMotion();
	const offset = reduceMotion ? 0 : 20;
	const panelTransition: Transition = reduceMotion
		? { duration: 0, opacity: spring("effects-fast") }
		: transition;

	return (
		<AnimatePresence>
			{keepRendered ? (
				// No `hidden={false}` here: Base UI merges it last and would keep the collapsed panel in the tab order.
				<BaseAccordion.Panel
					hiddenUntilFound={hiddenUntilFound}
					keepMounted
					render={
						<motion.div
							key="accordion-panel"
							data-slot="accordion-panel"
							// A collapsed panel is 0px tall; keep focus and assistive tech out of it.
							inert={!isOpen}
							initial={{ height: 0, opacity: 0, "--mask-stop": "0%", y: offset }}
							animate={
								isOpen
									? { height: "auto", opacity: 1, "--mask-stop": "100%", y: 0 }
									: { height: 0, opacity: 0, "--mask-stop": "0%", y: offset }
							}
							transition={panelTransition}
							style={{
								maskImage: "linear-gradient(black var(--mask-stop), transparent var(--mask-stop))",
								WebkitMaskImage:
									"linear-gradient(black var(--mask-stop), transparent var(--mask-stop))",
								overflow: "hidden",
								// Widen the clip box so focus outlines on flush controls are not cut off.
								marginInline: "-0.25rem",
								paddingInline: "0.25rem",
							}}
							{...props}
						/>
					}
				/>
			) : (
				isOpen && (
					<BaseAccordion.Panel
						hidden={false}
						hiddenUntilFound={hiddenUntilFound}
						keepMounted
						render={
							<motion.div
								key="accordion-panel"
								data-slot="accordion-panel"
								initial={{ height: 0, opacity: 0, "--mask-stop": "0%", y: offset }}
								animate={{
									height: "auto",
									opacity: 1,
									"--mask-stop": "100%",
									y: 0,
								}}
								exit={{ height: 0, opacity: 0, "--mask-stop": "0%", y: offset }}
								transition={panelTransition}
								style={{
									maskImage:
										"linear-gradient(black var(--mask-stop), transparent var(--mask-stop))",
									WebkitMaskImage:
										"linear-gradient(black var(--mask-stop), transparent var(--mask-stop))",
									overflow: "hidden",
									// Widen the clip box so focus outlines on flush controls are not cut off.
									marginInline: "-0.25rem",
									paddingInline: "0.25rem",
								}}
								{...props}
							/>
						}
					/>
				)
			)}
		</AnimatePresence>
	);
}

function Accordion({ collapsible = false, ...props }: AccordionProps) {
	return <PrimitiveAccordion collapsible={collapsible} {...props} />;
}

function AccordionItem({ className = "", ...props }: AccordionItemProps) {
	return (
		<PrimitiveAccordionItem className={cn("border-b last:border-b-0", className)} {...props} />
	);
}

export type AccordionTriggerProps = Omit<
	React.ComponentProps<typeof BaseAccordion.Trigger>,
	"className"
> & {
	className?: string;
	showArrow?: boolean;
};

function AccordionTrigger({
	className = "",
	children = null,
	showArrow = true,
	...props
}: AccordionTriggerProps) {
	return (
		<PrimitiveAccordionHeader className="flex">
			<PrimitiveAccordionTrigger
				className={cn(
					"focus-visible:border-ring flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-start text-sm font-medium transition-colors outline-none hover:underline disabled:opacity-50 [&[data-panel-open]>svg]:rotate-180 [&[data-state=open]>svg]:rotate-180",
					className,
				)}
				{...props}
			>
				{children}
				{showArrow && (
					<ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 motion-safe:transition-transform motion-safe:spring-spatial-fast" />
				)}
			</PrimitiveAccordionTrigger>
		</PrimitiveAccordionHeader>
	);
}

export type AccordionPanelProps = Omit<PrimitiveAccordionPanelProps, "className"> & {
	className?: string;
};

function AccordionPanel({ className = "", children = null, ...props }: AccordionPanelProps) {
	return (
		<PrimitiveAccordionPanel {...props}>
			<div className={cn("text-sm pt-1 pb-4", className)}>{children}</div>
		</PrimitiveAccordionPanel>
	);
}

const AccordionContent = AccordionPanel;

Accordion.displayName = "Accordion";
AccordionItem.displayName = "AccordionItem";
AccordionTrigger.displayName = "AccordionTrigger";
AccordionPanel.displayName = "AccordionPanel";
AccordionContent.displayName = "AccordionContent";

export {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionPanel,
	AccordionContent,
	useAccordionItem,
};
