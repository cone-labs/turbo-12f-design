"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/registry/cone-labs/lib/utils";
import { useDirection } from "@/registry/cone-labs/direction";

export interface StarRatingProps {
	totalStars?: number;
	defaultValue?: number;
	onRate?: (rating: number) => void;
	size?: "sm" | "md" | "lg";
	className?: string;
	disabled?: boolean;
	/** Names the group for assistive tech. */
	"aria-label"?: string;
}

const starSizes: Record<NonNullable<StarRatingProps["size"]>, string> = {
	sm: "size-4",
	md: "size-6",
	lg: "size-8",
};

export function StarRating({
	totalStars = 5,
	defaultValue = 0,
	onRate = undefined,
	size = "md",
	className = "",
	disabled = false,
	"aria-label": ariaLabel = "Rating",
}: StarRatingProps) {
	const [rating, setRating] = React.useState(defaultValue);
	const [hover, setHover] = React.useState(0);
	const starRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
	const dir = useDirection();

	const handleRating = (star: number) => {
		if (disabled) {
			return;
		}
		setRating(star);
		onRate?.(star);
	};

	// Radio-group keys: arrows move and select (wrapping), Home and End jump to the ends.
	const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, star: number) => {
		const forward = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
		const backward = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
		let next: number | null = null;
		if (event.key === forward || event.key === "ArrowUp") {
			next = star === totalStars ? 1 : star + 1;
		} else if (event.key === backward || event.key === "ArrowDown") {
			next = star === 1 ? totalStars : star - 1;
		} else if (event.key === "Home") {
			next = 1;
		} else if (event.key === "End") {
			next = totalStars;
		}
		if (next === null) {
			return;
		}
		event.preventDefault();
		handleRating(next);
		starRefs.current[next - 1]?.focus();
	};

	// Roving tab stop: the checked star, or the first one before any rating.
	const tabStop = rating > 0 ? rating : 1;

	return (
		<div
			role="radiogroup"
			aria-label={ariaLabel}
			aria-disabled={disabled || undefined}
			className={cn("flex items-center gap-2", disabled && "opacity-50", className)}
		>
			{Array.from({ length: totalStars }, (_, index) => index + 1).map((star) => {
				const filled = (hover || rating) >= star;
				return (
					<button
						key={star}
						ref={(node) => {
							starRefs.current[star - 1] = node;
						}}
						type="button"
						role="radio"
						aria-checked={rating === star}
						aria-label={`${star} of ${totalStars} stars`}
						tabIndex={star === tabStop ? 0 : -1}
						className={cn(
							"relative rounded-sm transition-[color,transform] spring-spatial-fast motion-safe:active:scale-[0.97]",
							// Filled stars are solid primary; empty ones are an outline, so state isn't colour alone.
							filled ? "text-primary" : "text-input",
							disabled && "cursor-not-allowed",
						)}
						onClick={() => handleRating(star)}
						onKeyDown={(event) => handleKeyDown(event, star)}
						onMouseEnter={() => !disabled && setHover(star)}
						onMouseLeave={() => !disabled && setHover(0)}
						disabled={disabled}
					>
						<Star
							aria-hidden
							className={cn(
								starSizes[size],
								"stroke-[1.5px] transition-[fill] spring-effects-fast",
								filled ? "fill-current" : "fill-transparent",
							)}
						/>
					</button>
				);
			})}
		</div>
	);
}

StarRating.displayName = "StarRating";
