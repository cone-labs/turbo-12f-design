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
	const [copied, setCopied] = useState(false);
	return (
		<button
			type="button"
			onClick={async () => {
				try {
					await navigator.clipboard.writeText(value);
					setCopied(true);
					setTimeout(() => setCopied(false), 2000);
				} catch {
					setCopied(false);
				}
			}}
			aria-label={`Copy ${label ?? value}`}
			className={cn(
				"group inline-flex max-w-full items-center gap-1.5 rounded-md px-1.5 py-0.5 text-left text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring outline-none",
				mono && "font-mono tabular-nums",
				className,
			)}
		>
			<span className="truncate">{label ?? value}</span>
			{copied ? (
				<Check className="size-3 shrink-0 text-success" aria-hidden />
			) : (
				<Copy className="size-3 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden />
			)}
			<span className="sr-only" aria-live="polite">
				{copied ? "Copied" : ""}
			</span>
		</button>
	);
}
