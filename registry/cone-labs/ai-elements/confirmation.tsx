"use client";

import * as React from "react";
import { CheckCircle2Icon, ShieldAlertIcon, XCircleIcon } from "lucide-react";

import { cn } from "@/registry/cone-labs/lib/utils";
import { Badge } from "@/registry/cone-labs/badge";
import { Button } from "@/registry/cone-labs/button";
import {
	Trace,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@/registry/cone-labs/trace";

export type ConfirmationState = "approval-requested" | "approved" | "rejected";

export type ConfirmationApproval = {
	id: string;
	approved?: boolean;
	reason?: string;
};

type ConfirmationContextValue = {
	state: ConfirmationState;
	approval?: ConfirmationApproval;
	/** True once this card has shown a request, so a decision made here fades in; one loaded already decided does not. */
	decidedLive: boolean;
};

const ConfirmationContext = React.createContext<ConfirmationContextValue | null>(null);

function useConfirmationContext(): ConfirmationContextValue {
	const context = React.useContext(ConfirmationContext);
	if (!context) {
		throw new Error("Confirmation subcomponents must be used within <Confirmation />.");
	}
	return context;
}

export type ConfirmationProps = React.ComponentProps<typeof Trace> & {
	state: ConfirmationState;
	approval?: ConfirmationApproval;
};

function Confirmation({
	className = "",
	state,
	approval,
	children,
	ref,
	onFocus,
	onBlur,
	...props
}: ConfirmationProps) {
	const [wasRequested, setWasRequested] = React.useState(state === "approval-requested");
	if (state === "approval-requested" && !wasRequested) {
		setWasRequested(true);
	}
	const decidedLive = wasRequested && state !== "approval-requested";
	const value = React.useMemo(
		() => ({ state, approval, decidedLive }),
		[state, approval, decidedLive],
	);
	const rootRef = React.useRef<HTMLDivElement | null>(null);
	// Removed elements fire no blur, so this stays true when the focused action unmounts.
	const focusInsideRef = React.useRef(false);
	const previousStateRef = React.useRef(state);

	const setRef = React.useCallback(
		(node: HTMLDivElement | null) => {
			rootRef.current = node;
			if (typeof ref === "function") {
				ref(node);
			} else if (ref) {
				ref.current = node;
			}
		},
		[ref],
	);

	// The actions unmount once a decision is made; move focus to the card instead of <body>.
	React.useLayoutEffect(() => {
		const previous = previousStateRef.current;
		previousStateRef.current = state;
		const root = rootRef.current;
		if (previous !== "approval-requested" || state === "approval-requested" || !root) {
			return;
		}
		if (focusInsideRef.current && !root.contains(document.activeElement)) {
			root.focus();
		}
	}, [state]);

	return (
		<ConfirmationContext.Provider value={value}>
			<Trace
				ref={setRef}
				tabIndex={-1}
				data-slot="confirmation"
				data-state={state}
				className={cn(
					"rounded-lg border p-3 transition-colors data-[state=approval-requested]:border-border data-[state=approval-requested]:bg-card data-[state=approved]:border-border/60 data-[state=approved]:bg-muted/30 data-[state=rejected]:border-destructive/30 data-[state=rejected]:bg-destructive/5",
					className,
				)}
				onFocus={(event) => {
					focusInsideRef.current = true;
					onFocus?.(event);
				}}
				onBlur={(event) => {
					if (!event.currentTarget.contains(event.relatedTarget)) {
						focusInsideRef.current = false;
					}
					onBlur?.(event);
				}}
				{...props}
			>
				{children}
			</Trace>
		</ConfirmationContext.Provider>
	);
}

export type ConfirmationTitleProps = Omit<React.ComponentProps<typeof TraceLine>, "status"> & {
	icon?: React.ReactNode;
	description?: React.ReactNode;
	badge?: React.ReactNode;
};

function renderStateIcon(state: ConfirmationState) {
	switch (state) {
		case "approval-requested":
			return <ShieldAlertIcon className="text-warning" />;
		case "approved":
			return <CheckCircle2Icon className="text-success" />;
		case "rejected":
			return <XCircleIcon />;
	}
}

function renderStateBadge(state: ConfirmationState) {
	switch (state) {
		case "approval-requested":
			return <Badge variant="outline">Approval required</Badge>;
		case "approved":
			return <Badge variant="secondary">Approved</Badge>;
		case "rejected":
			return <Badge variant="destructive">Rejected</Badge>;
	}
}

function ConfirmationTitle({
	className = "",
	icon,
	description,
	badge,
	children,
	...props
}: ConfirmationTitleProps) {
	const { state } = useConfirmationContext();
	const resolvedIcon = icon === undefined ? renderStateIcon(state) : icon;
	const resolvedBadge = badge === undefined ? renderStateBadge(state) : badge;

	return (
		<TraceLine
			status={state === "rejected" ? "error" : undefined}
			className={cn("w-full text-foreground", className)}
			{...props}
		>
			{resolvedIcon && <TraceIcon>{resolvedIcon}</TraceIcon>}
			<TraceTitle className="flex-1">{children}</TraceTitle>
			{description !== undefined && <TraceDescription>{description}</TraceDescription>}
			{resolvedBadge}
		</TraceLine>
	);
}

export type ConfirmationRequestProps = {
	children?: React.ReactNode;
};

function ConfirmationRequest({ children = null }: ConfirmationRequestProps) {
	const { state } = useConfirmationContext();
	if (state !== "approval-requested") {
		return null;
	}
	return <>{children}</>;
}

export type ConfirmationAcceptedProps = {
	children?: React.ReactNode;
};

function ConfirmationAccepted({ children = null }: ConfirmationAcceptedProps) {
	const { state } = useConfirmationContext();
	if (state !== "approved") {
		return null;
	}
	return <ConfirmationOutcome>{children}</ConfirmationOutcome>;
}

export type ConfirmationRejectedProps = {
	children?: React.ReactNode;
};

function ConfirmationRejected({ children = null }: ConfirmationRejectedProps) {
	const { state } = useConfirmationContext();
	if (state !== "rejected") {
		return null;
	}
	return <ConfirmationOutcome>{children}</ConfirmationOutcome>;
}

// The request and its actions unmount in one frame; the outcome fades in on spring-effects-fast so the swap reads as a change
// of state, not a jump. Opacity only, so it stays under reduced motion. A card loaded already decided renders as is.
function ConfirmationOutcome({ children }: { children: React.ReactNode }) {
	const { decidedLive } = useConfirmationContext();
	if (!decidedLive) {
		return <>{children}</>;
	}
	return (
		<div
			data-slot="confirmation-outcome"
			className="flex flex-col gap-2 transition-opacity spring-effects-fast starting:opacity-0"
		>
			{children}
		</div>
	);
}

export type ConfirmationActionsProps = React.ComponentProps<"div">;

function ConfirmationActions({ className = "", ...props }: ConfirmationActionsProps) {
	const { state } = useConfirmationContext();
	if (state !== "approval-requested") {
		return null;
	}

	return (
		<div
			data-slot="confirmation-actions"
			className={cn("flex flex-wrap items-center justify-end gap-2 pt-1", className)}
			{...props}
		/>
	);
}

export type ConfirmationActionProps = React.ComponentProps<typeof Button> & {
	/**
	 * Defaults the variant: `deny` is outline, `approve` is the primary fill.
	 * For a destructive tool call, pass `variant="destructive"` on the approve action and
	 * label both actions verb + object, e.g. "Clear cache" / "Keep cache", not "Approve" / "Deny".
	 */
	intent?: "approve" | "deny";
};

function ConfirmationAction({
	className = "",
	size = "sm",
	variant,
	intent,
	type = "button",
	...props
}: ConfirmationActionProps) {
	const resolvedVariant = variant ?? (intent === "deny" ? "outline" : "default");

	return (
		<Button
			data-slot="confirmation-action"
			type={type}
			size={size}
			variant={resolvedVariant}
			className={cn(className)}
			{...props}
		/>
	);
}

Confirmation.displayName = "Confirmation";
ConfirmationTitle.displayName = "ConfirmationTitle";
ConfirmationRequest.displayName = "ConfirmationRequest";
ConfirmationAccepted.displayName = "ConfirmationAccepted";
ConfirmationRejected.displayName = "ConfirmationRejected";
ConfirmationActions.displayName = "ConfirmationActions";
ConfirmationAction.displayName = "ConfirmationAction";

export {
	Confirmation,
	ConfirmationTitle,
	ConfirmationRequest,
	ConfirmationAccepted,
	ConfirmationRejected,
	ConfirmationActions,
	ConfirmationAction,
};
