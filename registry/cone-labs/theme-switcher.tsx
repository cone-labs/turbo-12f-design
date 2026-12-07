"use client";

import { useControlledState } from "@/registry/cone-labs/hooks/use-controlled-state";
import { Monitor, Moon, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type * as React from "react";
import { useCallback, useEffect, useId, useRef, useState, forwardRef } from "react";
import { spring } from "@/registry/cone-labs/lib/motion";
import { cn } from "@/registry/cone-labs/lib/utils";

export type ThemeSwitcherValue = "system" | "light" | "dark";

const themes: ReadonlyArray<{
	key: ThemeSwitcherValue;
	icon: LucideIcon;
	label: string;
}> = [
	{
		key: "system",
		icon: Monitor,
		label: "System theme",
	},
	{
		key: "light",
		icon: Sun,
		label: "Light theme",
	},
	{
		key: "dark",
		icon: Moon,
		label: "Dark theme",
	},
];

export interface ThemeSwitcherProps extends Omit<
	React.ComponentPropsWithoutRef<"div">,
	"value" | "defaultValue" | "onChange"
> {
	value?: ThemeSwitcherValue;
	onChange?: (theme: ThemeSwitcherValue) => void;
	defaultValue?: ThemeSwitcherValue;
}

export const ThemeSwitcher = forwardRef<HTMLDivElement, ThemeSwitcherProps>(
	(
		{ value = undefined, onChange = undefined, defaultValue = "system", className = "", ...props },
		ref,
	) => {
		const [theme, setTheme] = useControlledState<ThemeSwitcherValue>({
			defaultValue,
			value,
			onChange,
		});
		const [mounted, setMounted] = useState(false);
		// Unique per instance so the pill never flies between two switchers on one page.
		const layoutId = `activeTheme-${useId()}`;
		const reduceMotion = useReducedMotion();
		const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

		const handleThemeClick = useCallback(
			(themeKey: ThemeSwitcherValue) => {
				setTheme(themeKey);
			},
			[setTheme],
		);

		// Radio group keyboard model: arrows move and select, Home/End jump to the ends.
		const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
			const isRtl = getComputedStyle(event.currentTarget).direction === "rtl";
			const forward = isRtl ? "ArrowLeft" : "ArrowRight";
			const backward = isRtl ? "ArrowRight" : "ArrowLeft";
			let next: number;
			if (event.key === forward || event.key === "ArrowDown") {
				next = index + 1;
			} else if (event.key === backward || event.key === "ArrowUp") {
				next = index - 1;
			} else if (event.key === "Home") {
				next = 0;
			} else if (event.key === "End") {
				next = themes.length - 1;
			} else {
				return;
			}
			event.preventDefault();
			next = (next + themes.length) % themes.length;
			handleThemeClick(themes[next].key);
			buttonRefs.current[next]?.focus();
		};

		useEffect(() => {
			setMounted(true);
		}, []);

		// The stored theme is only known on the client: render the fixed-size shell up front
		// (no layout shift) and mark the active option once mounted.
		const activeTheme = mounted ? theme : undefined;

		return (
			<div
				ref={ref}
				role="radiogroup"
				aria-label="Theme"
				className={cn(
					"relative isolate flex h-8 rounded-full squircle-none bg-background p-1 ring-1 ring-border",
					className,
				)}
				{...props}
			>
				{themes.map(({ key, icon: Icon, label }, index) => {
					const isActive = activeTheme === key;

					return (
						<button
							ref={(node) => {
								buttonRefs.current[index] = node;
							}}
							role="radio"
							aria-checked={isActive}
							aria-label={label}
							tabIndex={isActive || (activeTheme === undefined && index === 0) ? 0 : -1}
							className="relative h-6 w-6 rounded-full squircle-none"
							key={key}
							onClick={() => handleThemeClick(key)}
							onKeyDown={(event) => handleKeyDown(event, index)}
							type="button"
						>
							{isActive && (
								<motion.div
									className="absolute inset-0 rounded-full squircle-none bg-secondary"
									layoutId={layoutId}
									transition={reduceMotion ? { duration: 0 } : spring("spatial-default")}
								/>
							)}
							<Icon
								aria-hidden="true"
								className={cn(
									"relative z-10 m-auto h-4 w-4",
									isActive ? "text-foreground" : "text-muted-foreground",
								)}
							/>
						</button>
					);
				})}
			</div>
		);
	},
);

ThemeSwitcher.displayName = "ThemeSwitcher";
