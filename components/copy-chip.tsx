"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** A value that copies on click. The label says what happens; the icon changes for two seconds. */
export function CopyChip({
	value,
	label,
	className,
	mono = true,
}: {
	value: string;
	label?: string;
	className?: string;
	mono?: boolean;
}) {
	const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
	async function copy() {
		try {
			await navigator.clipboard.writeText(value);
			setStatus("copied");
		} catch {
			setStatus("failed");
		}
		setTimeout(() => setStatus("idle"), 2000);
	}
	return (
		<>
			<button
				type="button"
				onClick={() => void copy()}
				aria-label={`Copy ${label ?? value}`}
				className={cn(
					"group inline-flex max-w-full items-center gap-1.5 rounded-md px-1.5 py-0.5 text-start text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring outline-none",
					mono && "font-mono tabular-nums",
					className,
				)}
			>
				<span className="truncate">{label ?? value}</span>
				{status === "copied" ? (
					<Check className="size-3 shrink-0 text-success" aria-hidden />
				) : (
					<Copy className="size-3 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden />
				)}
			</button>
			{/* Outside the button: a labelled button's children aren't exposed, so a region inside it may never speak. */}
			<span className="sr-only" role="status">
				{status === "copied" ? "Copied" : status === "failed" ? "Unable to copy" : ""}
			</span>
		</>
	);
}
