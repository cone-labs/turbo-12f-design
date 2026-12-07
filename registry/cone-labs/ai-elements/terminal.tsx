"use client";

import * as React from "react";
import { CheckIcon, CopyIcon, LoaderCircleIcon, TerminalIcon } from "lucide-react";

import { cn } from "@/registry/cone-labs/lib/utils";
import { Badge } from "@/registry/cone-labs/badge";
import type { BadgeProps } from "@/registry/cone-labs/badge";
import { Button } from "@/registry/cone-labs/button";
import type { ButtonProps } from "@/registry/cone-labs/button";
import {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@/registry/cone-labs/trace";

type TerminalContextValue = {
	output?: string;
	isStreaming: boolean;
};

const TerminalContext = React.createContext<TerminalContextValue | null>(null);

export type TerminalProps = React.ComponentProps<"div"> & {
	output?: string;
	isStreaming?: boolean;
	defaultOpen?: boolean;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
};

function Terminal({
	output,
	isStreaming = false,
	defaultOpen,
	open,
	onOpenChange,
	className = "",
	children,
	...props
}: TerminalProps) {
	const [uncontrolledOpen, setUncontrolledOpen] = React.useState<boolean | undefined>(defaultOpen);
	const isControlled = open !== undefined;
	const autoOpen = isStreaming && Boolean(output && output.length > 0);
	const resolvedOpen = isControlled ? open : (uncontrolledOpen ?? autoOpen);

	const handleOpenChange: NonNullable<
		React.ComponentProps<typeof TraceCollapsible>["onOpenChange"]
	> = (nextOpen, eventDetails) => {
		onOpenChange?.(nextOpen);
		if (!isControlled && !eventDetails.isCanceled) {
			setUncontrolledOpen(nextOpen);
		}
	};

	return (
		<TerminalContext.Provider value={{ output, isStreaming }}>
			<Trace data-slot="terminal" className={className} {...props}>
				<TraceCollapsible
					open={resolvedOpen}
					defaultOpen={defaultOpen ?? false}
					onOpenChange={handleOpenChange}
				>
					{children}
				</TraceCollapsible>
			</Trace>
		</TerminalContext.Provider>
	);
}

export type TerminalHeaderProps = React.ComponentProps<"div">;

function TerminalHeader({ className = "", ...props }: TerminalHeaderProps) {
	return (
		<div
			data-slot="terminal-header"
			className={cn("flex w-full min-w-0 items-center gap-2", className)}
			{...props}
		/>
	);
}

export type TerminalTitleProps = React.ComponentProps<typeof TraceCollapsibleTrigger> & {
	command?: string;
};

function TerminalTitle({ command, className = "", children, ...props }: TerminalTitleProps) {
	const ctx = React.useContext(TerminalContext);
	const isStreaming = ctx?.isStreaming ?? false;

	// Pass children to replace the whole title in other languages.
	const titleContent =
		children ?? (command ? (isStreaming ? `Running ${command}` : `Ran ${command}`) : "Terminal");

	return (
		<TraceCollapsibleTrigger
			data-slot="terminal-title"
			className={cn("min-w-0", className)}
			{...props}
		>
			{/* The title already says "Running…"/"Ran…", so skip trace's extra status icon and label. */}
			<TraceLine status={isStreaming ? "running" : undefined} statusIcon={null} statusLabel={null}>
				<TraceIcon>
					<TerminalIcon />
				</TraceIcon>
				<TraceTitle>{titleContent}</TraceTitle>
			</TraceLine>
		</TraceCollapsibleTrigger>
	);
}

export type TerminalStatusProps = BadgeProps & {
	isStreaming?: boolean;
	exitCode?: number;
};

function TerminalStatus({
	isStreaming,
	exitCode,
	variant,
	className = "",
	children,
	...props
}: TerminalStatusProps) {
	const ctx = React.useContext(TerminalContext);
	const streaming = isStreaming ?? ctx?.isStreaming ?? false;

	if (children !== undefined) {
		return (
			<Badge
				data-slot="terminal-status"
				variant={variant ?? "secondary"}
				className={cn("shrink-0", className)}
				{...props}
			>
				{children}
			</Badge>
		);
	}

	if (streaming) {
		return (
			<Badge
				data-slot="terminal-status"
				variant={variant ?? "secondary"}
				className={cn("shrink-0", className)}
				{...props}
			>
				<LoaderCircleIcon className="motion-safe:animate-spin motion-reduce:animate-pulse" />
				Running
			</Badge>
		);
	}

	if (exitCode !== undefined) {
		return (
			<Badge
				data-slot="terminal-status"
				variant={variant ?? (exitCode === 0 ? "secondary" : "destructive")}
				className={cn("shrink-0 tabular-nums", className)}
				{...props}
			>
				Exit {exitCode}
			</Badge>
		);
	}

	return null;
}

export type TerminalActionsProps = React.ComponentProps<"div">;

function TerminalActions({ className = "", ...props }: TerminalActionsProps) {
	return (
		<div
			data-slot="terminal-actions"
			className={cn("ms-auto flex shrink-0 items-center gap-1", className)}
			{...props}
		/>
	);
}

// Same copy behaviour as AIMessageCopyButton and StackTraceCopyButton: clipboard API, then
// the execCommand fallback (insecure contexts), then a visible "Unable to copy" message.
async function copyText(text: string): Promise<void> {
	try {
		await navigator.clipboard.writeText(text);
		return;
	} catch {
		// Fall through to the legacy path.
	}
	const textarea = document.createElement("textarea");
	textarea.value = text;
	textarea.style.position = "fixed";
	textarea.style.opacity = "0";
	document.body.append(textarea);
	textarea.select();
	const copied = document.execCommand("copy");
	textarea.remove();
	if (!copied) {
		throw new Error("Unable to copy");
	}
}

export type TerminalCopyButtonProps = Omit<ButtonProps, "value" | "onCopy" | "onError"> & {
	value?: string;
	onCopy?: () => void;
	onError?: (error: Error) => void;
	timeout?: number;
};

function TerminalCopyButton({
	value,
	onCopy,
	onError,
	timeout = 2000,
	variant = "ghost",
	size = "icon-xs",
	className = "",
	onClick,
	type = "button",
	...props
}: TerminalCopyButtonProps) {
	const ctx = React.useContext(TerminalContext);
	const [isCopied, setIsCopied] = React.useState(false);
	const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
	const [copyFailed, setCopyFailed] = React.useState(false);

	React.useEffect(() => {
		return () => {
			if (timeoutRef.current !== null) {
				clearTimeout(timeoutRef.current);
			}
		};
	}, []);

	const textToCopy = value ?? ctx?.output ?? "";

	const handleClick = async (event: Parameters<NonNullable<ButtonProps["onClick"]>>[0]) => {
		onClick?.(event);
		if (event.defaultPrevented || !textToCopy) {
			return;
		}
		setCopyFailed(false);
		try {
			await copyText(textToCopy);
			setIsCopied(true);
			onCopy?.();
			clearTimeout(timeoutRef.current ?? undefined);
			timeoutRef.current = setTimeout(() => {
				setIsCopied(false);
			}, timeout);
		} catch (error) {
			setIsCopied(false);
			setCopyFailed(true);
			onError?.(error instanceof Error ? error : new Error(String(error)));
		}
	};

	return (
		<>
			<Button
				data-slot="terminal-copy-button"
				type={type}
				variant={variant}
				size={size}
				aria-label={isCopied ? "Copied output" : "Copy output"}
				className={cn("shrink-0 text-muted-foreground hover:text-foreground", className)}
				onClick={(event) => void handleClick(event)}
				{...props}
			>
				{isCopied ? <CheckIcon /> : <CopyIcon />}
			</Button>
			{/* Stays mounted so the failure is announced; visible only when copying failed. */}
			<span role="status" className={copyFailed ? "text-xs text-muted-foreground" : "sr-only"}>
				{copyFailed ? "Unable to copy. Select the text to copy it" : ""}
			</span>
		</>
	);
}

export type TerminalContentProps = React.ComponentProps<typeof TraceCollapsibleContent> & {
	output?: string;
};

function TerminalContent({ output, className = "", children, ...props }: TerminalContentProps) {
	const ctx = React.useContext(TerminalContext);
	const resolvedOutput = output ?? ctx?.output;
	const isStreaming = ctx?.isStreaming ?? false;
	const outputRef = React.useRef<HTMLPreElement>(null);

	// Keep the newest streamed lines in view; once streaming stops the reader controls scroll.
	React.useLayoutEffect(() => {
		const element = outputRef.current;
		if (isStreaming && element) {
			element.scrollTop = element.scrollHeight;
		}
	}, [isStreaming, resolvedOutput]);

	return (
		<TraceCollapsibleContent data-slot="terminal-content" className={className} {...props}>
			{children ??
				(resolvedOutput ? (
					<pre
						ref={outputRef}
						tabIndex={0}
						role="region"
						aria-label="Terminal output"
						dir="ltr"
						data-focus-inset=""
						className="max-h-64 scroll-fade-x overflow-y-auto rounded-lg border bg-muted/50 p-3 font-mono text-xs leading-relaxed text-foreground"
					>
						{resolvedOutput}
					</pre>
				) : null)}
		</TraceCollapsibleContent>
	);
}

Terminal.displayName = "Terminal";
TerminalHeader.displayName = "TerminalHeader";
TerminalTitle.displayName = "TerminalTitle";
TerminalStatus.displayName = "TerminalStatus";
TerminalActions.displayName = "TerminalActions";
TerminalCopyButton.displayName = "TerminalCopyButton";
TerminalContent.displayName = "TerminalContent";

export {
	Terminal,
	TerminalHeader,
	TerminalTitle,
	TerminalStatus,
	TerminalActions,
	TerminalCopyButton,
	TerminalContent,
};
