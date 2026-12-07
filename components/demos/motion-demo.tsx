"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/cone-labs/button";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
	const media = window.matchMedia(query);
	media.addEventListener("change", callback);
	return () => media.removeEventListener("change", callback);
}

function usePrefersReducedMotion(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => window.matchMedia(query).matches,
		() => false,
	);
}

// Full class names so Tailwind generates each utility.
const spatial = [
	{
		name: "spatial-fast",
		className: "spring-spatial-fast",
		use: "Popovers, menus, tooltips, press",
	},
	{
		name: "spatial-default",
		className: "spring-spatial-default",
		use: "Panels, sheets, dialogs, tabs",
	},
	{
		name: "spatial-slow",
		className: "spring-spatial-slow",
		use: "Full-screen and page-size moves",
	},
] as const;

const effects = [
	{ name: "effects-fast", className: "spring-effects-fast", use: "Hover, focus, pressed colour" },
	{
		name: "effects-default",
		className: "spring-effects-default",
		use: "Overlays and content fades",
	},
	{ name: "effects-slow", className: "spring-effects-slow", use: "Large surfaces changing colour" },
] as const;

export function MotionDemo() {
	const [on, setOn] = useState(false);
	const reduced = usePrefersReducedMotion();

	return (
		<div className="flex flex-col gap-5 p-5">
			<div className="flex flex-wrap items-center gap-3">
				<Button variant="outline" size="sm" onClick={() => setOn((value) => !value)}>
					{on ? "Back" : "Play the springs"}
				</Button>
				<p className="text-sm text-muted-foreground" aria-live="polite">
					Your system asks for{" "}
					<span className="font-medium text-foreground">{reduced ? "reduced" : "full"}</span> motion
					{reduced ? ": spatial springs run as effects springs, without overshoot." : "."}
				</p>
			</div>
			<ul className="flex flex-col gap-4">
				{spatial.map((spring) => (
					<li key={spring.name} className="flex flex-col gap-2">
						<p className="flex flex-wrap items-baseline gap-x-2 text-sm">
							<span className="font-mono">{spring.name}</span>
							<span className="text-muted-foreground">{spring.use}</span>
						</p>
						<div className="@container relative h-8 rounded-md bg-muted">
							<span
								aria-hidden
								className={cn(
									"absolute top-1 inset-s-1 size-6 rounded-sm bg-foreground transition-transform",
									spring.className,
									// 100cqw is the track's width; the square travels it less its own size and the insets.
									on && "translate-x-[calc(100cqw-2rem)] rtl:-translate-x-[calc(100cqw-2rem)]",
								)}
							/>
						</div>
					</li>
				))}
				{effects.map((spring) => (
					<li key={spring.name} className="flex flex-col gap-2">
						<p className="flex flex-wrap items-baseline gap-x-2 text-sm">
							<span className="font-mono">{spring.name}</span>
							<span className="text-muted-foreground">{spring.use}</span>
						</p>
						<div
							aria-hidden
							className={cn(
								"h-8 rounded-md transition-colors",
								spring.className,
								on ? "bg-primary" : "bg-muted",
							)}
						/>
					</li>
				))}
			</ul>
		</div>
	);
}
