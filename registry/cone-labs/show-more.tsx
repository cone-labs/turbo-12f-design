"use client";
import { spring } from "@/registry/cone-labs/lib/motion";
import { cn } from "@/registry/cone-labs/lib/utils";
import { ChevronDown } from "lucide-react";
import { Separator } from "@/registry/cone-labs/separator";
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
	useAccordionItem,
} from "@/registry/cone-labs/accordion";
import { buttonVariants } from "@/registry/cone-labs/button";
import type * as React from "react";
import { useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";

const getColorVar = (color?: string): string => {
	if (!color) {
		return "var(--background)";
	}
	if (color.match(/\(|var\(|hsl\(|oklch\(|rgb\(|rgba\(|#[0-9a-fA-F]/)) {
		return color;
	}

	const colorName = color.startsWith("from-")
		? color.slice(5)
		: color.startsWith("bg-")
			? color.slice(3)
			: color;

	return `var(--${colorName})`;
};

function ShowMoreButton({ isOpen }: { isOpen: boolean }) {
	return (
		<div className="w-full -mt-4.5 flex items-center justify-center pb-2">
			<div
				className={cn(
					buttonVariants({
						variant: "raised",
						size: "default",
					}),
					"rounded-full squircle-none z-10 relative overflow-hidden",
				)}
			>
				{isOpen ? "Show less" : "Show more"}
				<ChevronDown
					aria-hidden="true"
					className={cn(
						"text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 -mt-0.5 motion-safe:transition-transform motion-safe:spring-spatial-default",
						isOpen ? "rotate-180" : "rotate-0",
					)}
				/>
			</div>
		</div>
	);
}

interface ShowMoreContentProps {
	children: React.ReactNode;
	moreContent: React.ReactNode;
	showSeparator: boolean;
	defaultColor: string;
	darkColor: string;
}

function ShowMoreGradient({
	color,
	height,
}: {
	color: { default: string; dark: string };
	height: number;
}) {
	return (
		<>
			<div
				className="dark:hidden absolute inset-x-0 bottom-0"
				style={{
					height,
					backgroundImage: `linear-gradient(to top, ${getColorVar(color.default)}, transparent)`,
				}}
			/>
			<div
				className="hidden dark:block absolute inset-x-0 bottom-0"
				style={{
					height,
					backgroundImage: `linear-gradient(to top, ${getColorVar(color.dark)}, transparent)`,
				}}
			/>
		</>
	);
}

function ShowMoreContent({
	children,
	moreContent,
	showSeparator,
	defaultColor,
	darkColor,
}: ShowMoreContentProps) {
	const { isOpen } = useAccordionItem();
	const color = { default: defaultColor, dark: darkColor };

	return (
		<div className="relative">
			<div className="relative">{children}</div>

			<AccordionContent className="border-none p-0 relative overflow-hidden" keepRendered>
				{moreContent}
			</AccordionContent>

			{/* One trigger that stays mounted, so focus never drops on toggle; only the mask animates. */}
			<div className={cn("w-full relative z-10", isOpen ? "mt-8" : "pt-6")}>
				{showSeparator && (
					<div className={cn("relative", isOpen ? "z-[10]" : "z-[1]")}>
						<Separator decoration />
					</div>
				)}
				<AnimatePresence initial={false}>
					<motion.div
						key={isOpen ? "open" : "closed"}
						aria-hidden="true"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={spring("effects-default")}
						className={cn(
							"pointer-events-none absolute inset-x-0 bottom-6.75",
							isOpen ? "z-[9]" : "z-[5]",
						)}
					>
						<ShowMoreGradient color={color} height={isOpen ? 40 : 80} />
					</motion.div>
				</AnimatePresence>
				<AccordionTrigger
					showArrow={false}
					className="w-full px-0 pt-0 pb-0 group flex-row-reverse items-center justify-end hover:no-underline hover:cursor-pointer rounded-none [&>svg]:hidden relative z-[11]"
				>
					<ShowMoreButton isOpen={isOpen} />
				</AccordionTrigger>
			</div>
		</div>
	);
}

export interface ShowMoreProps {
	children?: React.ReactNode;
	moreContent?: React.ReactNode;
	maskColor?: string | { default?: string; dark?: string };
	showSeparator?: boolean;
}

export function ShowMore({
	children = null,
	moreContent = null,
	maskColor = "var(--background)",
	showSeparator = true,
}: ShowMoreProps) {
	const hasMoreContent = moreContent !== null && moreContent !== undefined;

	const defaultColor = useMemo(
		() =>
			typeof maskColor === "object" && maskColor !== null
				? maskColor.default || maskColor.dark || "var(--background)"
				: maskColor,
		[maskColor],
	);
	const darkColor = useMemo(
		() =>
			typeof maskColor === "object" && maskColor !== null
				? maskColor.dark || maskColor.default || "var(--background)"
				: maskColor,
		[maskColor],
	);

	if (!hasMoreContent) {
		return <div>{children}</div>;
	}

	return (
		<Accordion type="single" collapsible className="w-full">
			<AccordionItem value="show-more" className="w-full border-none">
				<ShowMoreContent
					moreContent={moreContent}
					showSeparator={showSeparator}
					defaultColor={defaultColor}
					darkColor={darkColor}
				>
					{children}
				</ShowMoreContent>
			</AccordionItem>
		</Accordion>
	);
}

ShowMoreButton.displayName = "ShowMoreButton";
ShowMoreContent.displayName = "ShowMoreContent";
ShowMore.displayName = "ShowMore";
