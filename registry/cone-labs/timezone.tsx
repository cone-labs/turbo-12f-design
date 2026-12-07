"use client";

import * as React from "react";
import { Popover, PopoverTrigger, PopoverContent } from "@/registry/cone-labs/popover";
import { Button } from "@/registry/cone-labs/button";
import { cn } from "@/registry/cone-labs/lib/utils";

const ONE_SECOND = 1000;
const ONE_MINUTE = 60 * ONE_SECOND;
const ONE_HOUR = 60 * ONE_MINUTE;
const ONE_DAY = 24 * ONE_HOUR;

/** The largest unit that fits, so the relative time reads as one locale-correct phrase. */
const RELATIVE_UNITS: Array<[Intl.RelativeTimeFormatUnit, number]> = [
	["year", 365 * ONE_DAY],
	["month", 30 * ONE_DAY],
	["day", ONE_DAY],
	["hour", ONE_HOUR],
	["minute", ONE_MINUTE],
	["second", ONE_SECOND],
];

const DATE_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
	year: "numeric",
	month: "short",
	day: "numeric",
	hour: "numeric",
	minute: "2-digit",
	second: "2-digit",
};

type CopiedButtonType = "user" | "utc" | "relative";

export type TimezoneProps = Omit<
	React.ComponentProps<typeof PopoverContent>,
	"children" | "render"
> & {
	timestamp?: number | string | Date;
	/** The trigger. Defaults to a ghost button showing the time in the user's zone. */
	render?: React.ComponentProps<typeof PopoverTrigger>["render"] | null;
	/** Locale for the times and the relative time. Defaults to the user's locale. */
	locale?: Intl.LocalesArgument;
};

const subscribeNever = () => () => {};

interface TimeDescription {
	user: string;
	utc: string;
	relative: string;
}

/** The user-zone time, the UTC time and the relative time ("2 minutes ago") of `timestamp`, as of `now`. */
function describeTime(
	timestamp: number | string | Date,
	now: number,
	userFormatter: Intl.DateTimeFormat | null,
	utcFormatter: Intl.DateTimeFormat,
	relativeFormatter: Intl.RelativeTimeFormat,
): TimeDescription {
	if (!timestamp || !userFormatter) {
		return { user: "", utc: "", relative: "" };
	}

	let date: Date;
	if (typeof timestamp === "string") {
		date = new Date(timestamp);
	} else if (typeof timestamp === "number") {
		date = new Date(timestamp < 1e12 ? timestamp * 1000 : timestamp);
	} else {
		date = new Date(timestamp);
	}

	if (Number.isNaN(date.getTime())) {
		return { user: "Invalid date", utc: "Invalid date", relative: "Invalid date" };
	}

	const diffInMs = date.getTime() - now;
	const [unit, unitMs] = RELATIVE_UNITS.find(([, size]) => Math.abs(diffInMs) >= size) ?? [
		"second",
		ONE_SECOND,
	];
	const relative = relativeFormatter.format(Math.trunc(diffInMs / unitMs), unit);

	return { user: userFormatter.format(date), utc: utcFormatter.format(date), relative };
}

function Timezone({
	timestamp,
	render = null,
	className = "",
	side = "top",
	sideOffset = 4,
	locale = undefined,
	...props
}: TimezoneProps) {
	// The browser's time zone: unknown on the server and during hydration, known afterwards.
	const userTimezone = React.useSyncExternalStore(
		subscribeNever,
		() => Intl.DateTimeFormat().resolvedOptions().timeZone,
		() => null,
	);
	// "Now" only moves while the popover is open; it is refreshed when it opens and every second after.
	const [now, setNow] = React.useState(() => Date.now());
	const [fallbackTimestamp] = React.useState(() => Date.now());
	const [isOpen, setIsOpen] = React.useState(false);
	const [copyState, setCopyState] = React.useState<{
		row: CopiedButtonType;
		status: "copied" | "error";
	} | null>(null);
	const [isExiting, setIsExiting] = React.useState(false);
	const exitTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
	const resetTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

	const utcFormatter = React.useMemo(
		() => new Intl.DateTimeFormat(locale, { ...DATE_TIME_OPTIONS, timeZone: "UTC" }),
		[locale],
	);

	const userFormatter = React.useMemo(
		() =>
			userTimezone
				? new Intl.DateTimeFormat(locale, { ...DATE_TIME_OPTIONS, timeZone: userTimezone })
				: null,
		[locale, userTimezone],
	);

	const relativeFormatter = React.useMemo(
		() => new Intl.RelativeTimeFormat(locale, { numeric: "auto" }),
		[locale],
	);

	const {
		user: formattedUserTime,
		utc: formattedUtcTime,
		relative: relativeTime,
	} = describeTime(
		timestamp ?? fallbackTimestamp,
		now,
		userFormatter,
		utcFormatter,
		relativeFormatter,
	);

	React.useEffect(() => {
		if (!isOpen) {
			return;
		}
		const interval = setInterval(() => setNow(Date.now()), ONE_SECOND);
		return () => clearInterval(interval);
	}, [isOpen]);

	const clearCopyTimers = React.useCallback(() => {
		if (exitTimeoutRef.current) {
			clearTimeout(exitTimeoutRef.current);
			exitTimeoutRef.current = null;
		}
		if (resetTimeoutRef.current) {
			clearTimeout(resetTimeoutRef.current);
			resetTimeoutRef.current = null;
		}
	}, []);

	const handleOpenChange = (open: boolean) => {
		if (open) {
			setNow(Date.now());
		} else {
			clearCopyTimers();
			setCopyState(null);
			setIsExiting(false);
		}
		setIsOpen(open);
	};

	const copyToClipboard = React.useCallback(
		async (text: string, row: CopiedButtonType) => {
			if (!text || text === "Invalid date") {
				return;
			}

			clearCopyTimers();
			setIsExiting(false);
			try {
				await navigator.clipboard.writeText(text);
				setCopyState({ row, status: "copied" });
				exitTimeoutRef.current = setTimeout(() => {
					setIsExiting(true);
					resetTimeoutRef.current = setTimeout(() => {
						setCopyState(null);
						setIsExiting(false);
					}, 150);
				}, 1500);
			} catch {
				// Denied or unavailable (insecure context): keep the recovery hint until the next action.
				setCopyState({ row, status: "error" });
			}
		},
		[clearCopyTimers],
	);

	React.useEffect(() => {
		return () => {
			clearCopyTimers();
		};
	}, [clearCopyTimers]);

	const rows: Array<{ id: CopiedButtonType; label: string; value: string }> = [
		{ id: "user", label: userTimezone || "Loading…", value: formattedUserTime },
		{ id: "utc", label: "UTC", value: formattedUtcTime },
		{ id: "relative", label: "Relative", value: relativeTime },
	];

	const copyError = "Unable to copy. Select the text and copy it.";

	return (
		<Popover open={isOpen} onOpenChange={handleOpenChange}>
			<PopoverTrigger
				openOnHover
				render={
					render ?? (
						<Button variant="ghost" size="sm" className="font-normal tabular-nums">
							{/* UTC until the user's zone is known after hydration. */}
							{formattedUserTime || formattedUtcTime}
						</Button>
					)
				}
			/>
			<PopoverContent
				className={cn("w-full max-w-[min(24rem,calc(100vw-2rem))] gap-0.5 p-1", className)}
				side={side}
				sideOffset={sideOffset}
				{...props}
			>
				{/* Mounted empty before any copy so screen readers announce each result. */}
				<span role="status" className="sr-only">
					{copyState?.status === "copied"
						? "Copied"
						: copyState?.status === "error"
							? copyError
							: ""}
				</span>
				{rows.map(({ id, label, value }) => {
					const copied = copyState?.row === id && copyState.status === "copied";
					const failed = copyState?.row === id && copyState.status === "error";
					return (
						<React.Fragment key={id}>
							<Button
								variant="ghost"
								size="sm"
								className="font-normal"
								animation="colors"
								onClick={() => void copyToClipboard(value, id)}
							>
								<div className="w-full flex justify-start gap-2 text-xs">
									<div className="text-start text-muted-foreground w-40 min-w-0 shrink whitespace-normal break-words">
										{label}
									</div>
									<p
										className={cn(
											"tabular-nums font-mono text-foreground transition-opacity spring-effects-fast",
											copied && isExiting ? "opacity-0" : "opacity-100",
										)}
									>
										{copied ? "Copied" : value || "—"}
									</p>
								</div>
							</Button>
							{failed && (
								<p className="px-2.5 pb-1 text-xs text-muted-foreground">
									{copyError} <span className="font-mono text-foreground select-all">{value}</span>
								</p>
							)}
						</React.Fragment>
					);
				})}
			</PopoverContent>
		</Popover>
	);
}

Timezone.displayName = "Timezone";

export { Timezone };
