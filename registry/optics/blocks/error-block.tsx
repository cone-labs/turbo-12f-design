"use client";

import { Check, ChevronRight, Copy } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/optics/button";
import { cn } from "@/registry/optics/lib/utils";

interface ErrorBlockFooterContextValue {
	detailsOpen: boolean;
	setDetailsOpen: (open: boolean) => void;
	detailsId: string;
}

const ErrorBlockFooterContext = React.createContext<ErrorBlockFooterContextValue | null>(null);

function useErrorBlockFooter(componentName: string): ErrorBlockFooterContextValue {
	const context = React.useContext(ErrorBlockFooterContext);
	if (!context) {
		throw new Error(`${componentName} must be used within ErrorBlockFooter.`);
	}
	return context;
}

function ErrorBlock({ className = "", children, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="error-block"
			role="alert"
			className={cn(
				"bg-card relative overflow-hidden rounded-xl border border-l-danger/60 py-3.5 pr-4 pl-5 text-sm shadow-xs",
				className,
			)}
			{...props}
		>
			<span
				aria-hidden="true"
				data-slot="error-block-kerb"
				className="kerb-danger absolute inset-y-0 left-0 w-1"
			/>
			<div data-slot="error-block-body" className="space-y-3">
				{children}
			</div>
		</div>
	);
}

function ErrorBlockHeader({ className = "", ...props }: React.ComponentProps<"div">) {
	return <div data-slot="error-block-header" className={cn("space-y-0.5", className)} {...props} />;
}

function ErrorBlockTitle({ className = "", ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="error-block-title"
			className={cn("font-medium text-foreground", className)}
			{...props}
		/>
	);
}

function ErrorBlockDescription({ className = "", ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="error-block-description"
			className={cn("text-muted-foreground text-xs text-pretty", className)}
			{...props}
		/>
	);
}

function ErrorBlockSteps({ className = "", ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="error-block-steps"
			className={cn(
				"bg-background/80 rounded-lg border border-border/70 px-3 py-2.5 text-xs",
				className,
			)}
			{...props}
		/>
	);
}

function ErrorBlockStepsTitle({ className = "", ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="error-block-steps-title"
			className={cn("font-medium text-foreground", className)}
			{...props}
		/>
	);
}

function ErrorBlockStepsList({ className = "", ...props }: React.ComponentProps<"ol">) {
	return (
		<ol
			data-slot="error-block-steps-list"
			className={cn("text-muted-foreground mt-1.5 list-decimal space-y-1 pl-4", className)}
			{...props}
		/>
	);
}

function ErrorBlockStep({ className = "", ...props }: React.ComponentProps<"li">) {
	return <li data-slot="error-block-step" className={cn("text-pretty", className)} {...props} />;
}

function ErrorBlockActions({ className = "", ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="error-block-actions"
			className={cn("flex flex-wrap items-center gap-2", className)}
			{...props}
		/>
	);
}

export interface ErrorBlockFooterProps extends React.ComponentProps<"div"> {
	defaultDetailsOpen?: boolean;
	detailsOpen?: boolean;
	onDetailsOpenChange?: (open: boolean) => void;
}

function ErrorBlockFooter({
	defaultDetailsOpen = false,
	detailsOpen: controlledDetailsOpen,
	onDetailsOpenChange,
	className = "",
	children,
	...props
}: ErrorBlockFooterProps) {
	const [uncontrolledDetailsOpen, setUncontrolledDetailsOpen] = React.useState(defaultDetailsOpen);
	const detailsId = React.useId();
	const isControlled = controlledDetailsOpen !== undefined;
	const detailsOpen = isControlled ? controlledDetailsOpen : uncontrolledDetailsOpen;

	const setDetailsOpen = React.useCallback(
		(nextOpen: boolean) => {
			if (!isControlled) {
				setUncontrolledDetailsOpen(nextOpen);
			}
			onDetailsOpenChange?.(nextOpen);
		},
		[isControlled, onDetailsOpenChange],
	);

	const contextValue = React.useMemo(
		() => ({ detailsOpen, setDetailsOpen, detailsId }),
		[detailsOpen, setDetailsOpen, detailsId],
	);

	return (
		<ErrorBlockFooterContext.Provider value={contextValue}>
			<div
				data-slot="error-block-footer"
				className={cn("space-y-2.5 border-t border-border/60 pt-2", className)}
				{...props}
			>
				{children}
			</div>
		</ErrorBlockFooterContext.Provider>
	);
}

function ErrorBlockFooterActions({ className = "", ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="error-block-footer-actions"
			className={cn("flex flex-wrap items-center gap-1.5", className)}
			{...props}
		/>
	);
}

function ErrorBlockFooterDivider({ className = "", ...props }: React.ComponentProps<"span">) {
	return (
		<span
			aria-hidden="true"
			data-slot="error-block-footer-divider"
			className={cn("h-3.5 w-px bg-border", className)}
			{...props}
		/>
	);
}

function ErrorBlockDetailsTrigger({
	className = "",
	children,
	onClick,
	variant = "ghost",
	size = "sm",
	type = "button",
	...props
}: React.ComponentProps<typeof Button>) {
	const { detailsOpen, setDetailsOpen, detailsId } = useErrorBlockFooter(
		"ErrorBlockDetailsTrigger",
	);

	return (
		<Button
			data-slot="error-block-details-trigger"
			type={type}
			variant={variant}
			size={size}
			aria-expanded={detailsOpen}
			aria-controls={detailsId}
			className={cn("-ml-2.5 text-muted-foreground hover:text-foreground", className)}
			onClick={(event) => {
				onClick?.(event);
				if (!event.defaultPrevented) {
					setDetailsOpen(!detailsOpen);
				}
			}}
			{...props}
		>
			<ChevronRight
				aria-hidden="true"
				className={cn("size-3.5 transition-transform", detailsOpen && "rotate-90")}
			/>
			{children ?? "Technical details"}
		</Button>
	);
}

export interface ErrorBlockDetailsContentProps extends Omit<
	React.ComponentProps<"div">,
	"children"
> {
	value: string;
	copyLabel?: string;
	copiedLabel?: string;
	children?: React.ReactNode;
}

function ErrorBlockDetailsContent({
	value,
	copyLabel = "Copy details",
	copiedLabel = "Copied",
	className = "",
	children,
	...props
}: ErrorBlockDetailsContentProps) {
	const { detailsOpen, detailsId } = useErrorBlockFooter("ErrorBlockDetailsContent");
	const [copied, setCopied] = React.useState(false);
	const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

	React.useEffect(() => {
		return () => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
			}
		};
	}, []);

	const handleCopy = React.useCallback(async () => {
		if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
			return;
		}
		try {
			await navigator.clipboard.writeText(value);
			setCopied(true);
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
			}
			timeoutRef.current = setTimeout(() => {
				setCopied(false);
				timeoutRef.current = null;
			}, 2000);
		} catch {
			// Clipboard write rejected (e.g. insecure context or denied permission)
		}
	}, [value]);

	if (!detailsOpen) {
		return null;
	}

	return (
		<div
			id={detailsId}
			data-slot="error-block-details-content"
			className={cn("space-y-2", className)}
			{...props}
		>
			<pre
				data-slot="error-block-details-pre"
				className="bg-muted max-h-56 overflow-auto rounded-md p-2.5 font-mono text-xs text-muted-foreground whitespace-pre-wrap break-words"
			>
				{children ?? value}
			</pre>
			<div className="flex items-center gap-2">
				<Button
					type="button"
					variant="outline"
					size="sm"
					onClick={handleCopy}
					aria-label={copied ? copiedLabel : copyLabel}
				>
					{copied ? (
						<Check aria-hidden="true" className="size-3.5 text-success" />
					) : (
						<Copy aria-hidden="true" className="size-3.5" />
					)}
					{copied ? copiedLabel : copyLabel}
				</Button>
				<span className="sr-only" aria-live="polite">
					{copied ? copiedLabel : ""}
				</span>
			</div>
		</div>
	);
}

ErrorBlock.displayName = "ErrorBlock";
ErrorBlockHeader.displayName = "ErrorBlockHeader";
ErrorBlockTitle.displayName = "ErrorBlockTitle";
ErrorBlockDescription.displayName = "ErrorBlockDescription";
ErrorBlockSteps.displayName = "ErrorBlockSteps";
ErrorBlockStepsTitle.displayName = "ErrorBlockStepsTitle";
ErrorBlockStepsList.displayName = "ErrorBlockStepsList";
ErrorBlockStep.displayName = "ErrorBlockStep";
ErrorBlockActions.displayName = "ErrorBlockActions";
ErrorBlockFooter.displayName = "ErrorBlockFooter";
ErrorBlockFooterActions.displayName = "ErrorBlockFooterActions";
ErrorBlockFooterDivider.displayName = "ErrorBlockFooterDivider";
ErrorBlockDetailsTrigger.displayName = "ErrorBlockDetailsTrigger";
ErrorBlockDetailsContent.displayName = "ErrorBlockDetailsContent";

export {
	ErrorBlock,
	ErrorBlockHeader,
	ErrorBlockTitle,
	ErrorBlockDescription,
	ErrorBlockSteps,
	ErrorBlockStepsTitle,
	ErrorBlockStepsList,
	ErrorBlockStep,
	ErrorBlockActions,
	ErrorBlockFooter,
	ErrorBlockFooterActions,
	ErrorBlockFooterDivider,
	ErrorBlockDetailsTrigger,
	ErrorBlockDetailsContent,
};
