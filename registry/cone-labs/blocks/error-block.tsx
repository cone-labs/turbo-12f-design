"use client";

import { Check, ChevronRight, Copy } from "lucide-react";
import * as React from "react";
import { cn } from "@/registry/cone-labs/lib/utils";
import { Button } from "../button";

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
			className={cn(
				"bg-card relative overflow-hidden rounded-xl border border-s-destructive/60 py-3.5 pe-4 ps-5 text-sm shadow-xs",
				className,
			)}
			{...props}
		>
			<span
				aria-hidden="true"
				data-slot="error-block-kerb"
				className="kerb-danger absolute inset-y-0 inset-s-0 w-1 before:animate-none"
			/>
			<div data-slot="error-block-body" className="space-y-3">
				{children}
			</div>
		</div>
	);
}

function ErrorBlockHeader({ className = "", ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="error-block-header"
			role="alert"
			className={cn("space-y-0.5", className)}
			{...props}
		/>
	);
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
			className={cn("text-muted-foreground mt-1.5 list-decimal space-y-1 ps-4", className)}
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
			className={cn("-ms-2.5 text-muted-foreground hover:text-foreground", className)}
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
				className={cn(
					"size-3.5 motion-safe:transition-transform",
					detailsOpen ? "rotate-90" : "rtl:rotate-180",
				)}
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
	return (
		<div
			id={detailsId}
			hidden={!detailsOpen}
			data-slot="error-block-details-content"
			className={cn("space-y-2", className)}
			{...props}
		>
			{detailsOpen && (
				<>
					<pre
						data-slot="error-block-details-pre"
						tabIndex={0}
						role="region"
						aria-label="Technical details"
						className="bg-muted max-h-56 overflow-auto rounded-md p-2.5 font-mono text-xs text-muted-foreground whitespace-pre-wrap break-words"
					>
						{children ?? value}
					</pre>
					<ErrorBlockCopyDetails
						key={value}
						value={value}
						copyLabel={copyLabel}
						copiedLabel={copiedLabel}
					/>
				</>
			)}
		</div>
	);
}

type CopyOutcome = "copied" | "failed";

function ErrorBlockCopyDetails({
	value,
	copyLabel,
	copiedLabel,
}: {
	value: string;
	copyLabel: string;
	copiedLabel: string;
}) {
	const [feedback, setFeedback] = React.useState<{
		outcome: CopyOutcome;
		repeated: boolean;
	} | null>(null);

	React.useEffect(() => {
		if (feedback?.outcome !== "copied") {
			return;
		}
		const timeout = setTimeout(() => setFeedback(null), 2000);
		return () => clearTimeout(timeout);
	}, [feedback]);

	async function copyDetails() {
		let outcome: CopyOutcome;
		try {
			await navigator.clipboard.writeText(value);
			outcome = "copied";
		} catch {
			outcome = "failed";
		}
		setFeedback((previous) => ({
			outcome,
			repeated: previous?.outcome === outcome && !previous.repeated,
		}));
	}

	const copied = feedback?.outcome === "copied";
	return (
		<div className="flex flex-wrap items-center gap-2">
			<Button type="button" variant="outline" size="sm" onClick={() => void copyDetails()}>
				{copied ? (
					<Check aria-hidden="true" className="size-3.5 text-success" />
				) : (
					<Copy aria-hidden="true" className="size-3.5" />
				)}
				{copyLabel}
			</Button>
			<span role="status" className="text-xs text-muted-foreground">
				{copied ? copiedLabel : feedback && "Copy failed. Select the details to copy them."}
				{feedback?.repeated && "\u00a0"}
			</span>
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
