import { cn } from "@/lib/utils";

/** R1C2 "parallel lanes" mark, tight contour (assets/brand/final/turbo-12f-mark-tight-*.svg). viewBox 0 0 240 120. */
export const TURBO_MARK_PATH =
	"M 88.080 11.840 C 90.245 7.510, 95.510 4, 99.840 4 L 140.832 4 C 145.162 4, 146.917 7.510, 144.752 11.840 L 120.448 60.448 L 78.336 60.448 L 67.080 82.960 C 64.915 87.290, 59.650 90.800, 55.320 90.800 L 15 90.800 C 10.670 90.800, 8.915 87.290, 11.080 82.960 L 31.240 42.640 C 33.405 38.310, 38.670 34.800, 43 34.800 L 76.600 34.800 Z M 151.920 108.160 C 149.755 112.490, 144.490 116, 140.160 116 L 99.168 116 C 94.838 116, 93.083 112.490, 95.248 108.160 L 119.552 59.552 L 161.664 59.552 L 172.920 37.040 C 175.085 32.710, 180.350 29.200, 184.680 29.200 L 225 29.200 C 229.330 29.200, 231.085 32.710, 228.920 37.040 L 208.760 77.360 C 206.595 81.690, 201.330 85.200, 197 85.200 L 163.400 85.200 Z";

/** The mark in a single colour. Defaults to the orchid `--primary`; pass `className="fill-foreground"` for neutral use. */
export function BrandMark({
	className = "h-5",
	fillClass = "fill-primary",
	title = "turbo-12f",
}: {
	className?: string;
	fillClass?: string;
	title?: string | null;
}) {
	return (
		<svg
			viewBox="0 0 240 120"
			className={cn("aspect-[2/1] w-auto shrink-0", className)}
			role={title ? "img" : undefined}
			aria-label={title ?? undefined}
			aria-hidden={title ? undefined : true}
			fill="none"
		>
			<path className={fillClass} d={TURBO_MARK_PATH} />
		</svg>
	);
}

/** The product name in the UI: lowercase, semibold. */
export function Wordmark({ className }: { className?: string }) {
	return (
		<span className={cn("text-[1.05rem] font-semibold tracking-tight", className)}>turbo-12f</span>
	);
}

/**
 * Footer wordmark: outlined live text (Geist Sans 600, tracking -0.05em, 3px plum stroke, filled with the page
 * background so it reads as an engraving), the R1C2 mark outlined after the "f". Scales with its container.
 */
export function FooterWordmark({ className }: { className?: string }) {
	return (
		<div
			className={cn("select-none", className)}
			style={{ containerType: "inline-size" }}
			aria-hidden="true"
		>
			<div className="flex items-start gap-[0.07em]" style={{ fontSize: "21.2cqw" }}>
				<p
					className="whitespace-nowrap font-semibold leading-[0.85] tracking-[-0.05em] text-background"
					style={{ WebkitTextStroke: "3px var(--plum-rule)", paintOrder: "stroke fill" }}
				>
					turbo-12f
				</p>
				<svg viewBox="0 0 240 120" className="mt-[0.06em] h-[0.3em] w-[0.6em] shrink-0" fill="none">
					<path
						d={TURBO_MARK_PATH}
						stroke="var(--plum-rule)"
						strokeWidth="1.5"
						strokeLinejoin="round"
						vectorEffect="non-scaling-stroke"
					/>
				</svg>
			</div>
		</div>
	);
}
