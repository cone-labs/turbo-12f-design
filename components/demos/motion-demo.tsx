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

export function usePrefersReducedMotion(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => window.matchMedia(query).matches,
		() => false,
	);
}

const durations = [
	{ name: "Fast", ms: 150, use: "Hover, focus, press feedback" },
	{ name: "Normal", ms: 250, use: "Panels sliding, drill-in and back, drawers opening" },
] as const;

export function MotionDemo() {
	const [moved, setMoved] = useState(false);
	const reduced = usePrefersReducedMotion();

	return (
		<div className="flex flex-col gap-5 p-5">
			<div className="flex flex-wrap items-center gap-3">
				<Button variant="outline" size="sm" onClick={() => setMoved((m) => !m)}>
					{moved ? "Move back" : "Move across"}
				</Button>
				<p className="text-sm text-muted-foreground" aria-live="polite">
					Your system asks for{" "}
					<span className="font-medium text-foreground">{reduced ? "reduced" : "full"}</span> motion
					{reduced ? ": the squares jump instead of sliding." : "."}
				</p>
			</div>
			<ul className="flex flex-col gap-4">
				{durations.map((d) => (
					<li key={d.name} className="flex flex-col gap-2">
						<p className="flex flex-wrap items-baseline gap-x-2 text-sm">
							<span className="font-medium">{d.name}</span>
							<span className="font-mono tabular-nums">{d.ms}ms</span>
							<span className="text-muted-foreground">{d.use}</span>
						</p>
						<div className="relative h-8 rounded-md bg-muted">
							<span
								aria-hidden
								className={cn(
									"absolute top-1 size-6 rounded-sm bg-foreground ease-out motion-reduce:transition-none",
									moved ? "inset-s-[calc(100%-1.75rem)]" : "inset-s-1",
								)}
								style={{
									transitionProperty: "inset-inline-start",
									transitionDuration: `${d.ms}ms`,
								}}
							/>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}
