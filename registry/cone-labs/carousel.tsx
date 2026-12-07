"use client";
import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { UseEmblaCarouselType } from "embla-carousel-react";

import { cn } from "@/registry/cone-labs/lib/utils";
import { Button } from "@/registry/cone-labs/button";
import { useDirection } from "@/registry/cone-labs/direction";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

export type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
export type CarouselOptions = UseCarouselParameters[0];
export type CarouselPlugin = UseCarouselParameters[1];

export type CarouselProps = {
	opts?: CarouselOptions;
	plugins?: CarouselPlugin;
	orientation?: "horizontal" | "vertical";
	setApi?: (api: CarouselApi) => void;
};

type CarouselContextProps = {
	carouselRef: ReturnType<typeof useEmblaCarousel>[0];
	api: ReturnType<typeof useEmblaCarousel>[1];
	scrollPrev: () => void;
	scrollNext: () => void;
	canScrollPrev: boolean;
	canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
	const context = React.useContext(CarouselContext);

	if (!context) {
		throw new Error("useCarousel must be used within a <Carousel />");
	}

	return context;
}

/** Slides jump instead of scrolling when the person has asked for reduced motion. */
function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Carousel({
	orientation = "horizontal",
	opts = {},
	setApi = undefined,
	plugins = [],
	className = "",
	children = null,
	...props
}: React.ComponentProps<"div"> &
	// Pass `aria-label` or `aria-labelledby`: a region is only exposed as a landmark when it has a name.
	// Kept optional so existing consumers keep compiling.
	CarouselProps) {
	const direction = useDirection();
	const [carouselRef, api] = useEmblaCarousel(
		{
			direction,
			...opts,
			axis: orientation === "horizontal" ? "x" : "y",
		},
		plugins,
	);
	const [canScrollPrev, setCanScrollPrev] = React.useState(false);
	const [canScrollNext, setCanScrollNext] = React.useState(false);

	const onSelect = React.useCallback((emblaApi: CarouselApi) => {
		if (!emblaApi) {
			return;
		}
		setCanScrollPrev(emblaApi.canScrollPrev());
		setCanScrollNext(emblaApi.canScrollNext());
	}, []);

	const scrollPrev = React.useCallback(() => {
		api?.scrollPrev(prefersReducedMotion());
	}, [api]);

	const scrollNext = React.useCallback(() => {
		api?.scrollNext(prefersReducedMotion());
	}, [api]);

	const handleKeyDown = React.useCallback(
		(event: React.KeyboardEvent<HTMLDivElement>) => {
			// Leave arrow keys to text fields and sliders inside a slide.
			const target = event.target;
			if (
				target instanceof Element &&
				target.closest(
					"input, textarea, select, [contenteditable=''], [contenteditable='true'], [role=slider]",
				)
			) {
				return;
			}
			let prevKey: string;
			let nextKey: string;
			if (orientation === "vertical") {
				prevKey = "ArrowUp";
				nextKey = "ArrowDown";
			} else {
				// In RTL the previous slide sits to the right, so the arrow keys swap.
				prevKey = direction === "rtl" ? "ArrowRight" : "ArrowLeft";
				nextKey = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			}
			if (event.key === prevKey) {
				event.preventDefault();
				scrollPrev();
			} else if (event.key === nextKey) {
				event.preventDefault();
				scrollNext();
			}
		},
		[direction, orientation, scrollPrev, scrollNext],
	);

	React.useEffect(() => {
		if (!api || !setApi) {
			return;
		}
		// Hands the parent the Embla instance once the external carousel exists; Embla is the system being synced.
		setApi(api);
	}, [api, setApi]);

	React.useEffect(() => {
		if (!api) {
			return;
		}
		// Reads Embla's current scroll state once the instance exists, then follows its events; Embla is the
		// external system being synced.
		// eslint-disable-next-line react-hooks/set-state-in-effect
		onSelect(api);
		api.on("reInit", onSelect);
		api.on("select", onSelect);

		return () => {
			api?.off("select", onSelect);
		};
	}, [api, onSelect]);

	React.useEffect(() => {
		if (!api) {
			return;
		}
		// Give each slide its position ("2 of 5") unless the consumer named it.
		const labelSlides = (emblaApi: NonNullable<CarouselApi>) => {
			const nodes = emblaApi.slideNodes();
			const formatter = new Intl.NumberFormat(undefined);
			nodes.forEach((node, index) => {
				if (node.hasAttribute("aria-label") && !node.hasAttribute("data-auto-label")) {
					return;
				}
				node.setAttribute("data-auto-label", "");
				node.setAttribute(
					"aria-label",
					`${formatter.format(index + 1)} of ${formatter.format(nodes.length)}`,
				);
			});
		};
		labelSlides(api);
		api.on("reInit", labelSlides);
		return () => {
			api.off("reInit", labelSlides);
		};
	}, [api]);

	return (
		<CarouselContext.Provider
			value={{
				carouselRef,
				api,
				opts,
				orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
				scrollPrev,
				scrollNext,
				canScrollPrev,
				canScrollNext,
			}}
		>
			<div
				onKeyDown={handleKeyDown}
				// The controls sit in a row under the slides, inside the box, so they stay reachable on narrow screens.
				className={cn(
					"relative grid grid-cols-[1fr_auto_auto] gap-2 [&>:not(button)]:col-span-full",
					className,
				)}
				role="region"
				aria-roledescription="carousel"
				data-slot="carousel"
				{...props}
			>
				{children}
			</div>
		</CarouselContext.Provider>
	);
}

function CarouselContent({ className = "", ...props }: React.ComponentProps<"div">) {
	const { carouselRef, orientation } = useCarousel();

	return (
		<div ref={carouselRef} className="overflow-hidden" data-slot="carousel-content">
			<div
				className={cn("flex", orientation === "horizontal" ? "-ms-4" : "-mt-4 flex-col", className)}
				{...props}
			/>
		</div>
	);
}

function CarouselItem({ className = "", ...props }: React.ComponentProps<"div">) {
	const { orientation } = useCarousel();

	return (
		<div
			role="group"
			aria-roledescription="slide"
			data-slot="carousel-item"
			className={cn(
				"min-w-0 shrink-0 grow-0 basis-full",
				orientation === "horizontal" ? "ps-4" : "pt-4",
				className,
			)}
			{...props}
		/>
	);
}

function CarouselPrevious({
	className = "",
	variant = "outline",
	size = "icon-sm",
	...props
}: React.ComponentProps<typeof Button>) {
	const { orientation, scrollPrev, canScrollPrev } = useCarousel();

	return (
		<Button
			data-slot="carousel-previous"
			variant={variant}
			size={size}
			className={cn(
				"col-start-2 rounded-full squircle-none touch-manipulation",
				orientation === "vertical" && "rotate-90",
				className,
			)}
			disabled={!canScrollPrev}
			// Keep focus on the button when it disables at either end.
			focusableWhenDisabled
			onClick={scrollPrev}
			{...props}
		>
			<ChevronLeftIcon className={orientation === "horizontal" ? "rtl:rotate-180" : undefined} />
			<span className="sr-only">Previous slide</span>
		</Button>
	);
}

function CarouselNext({
	className = "",
	variant = "outline",
	size = "icon-sm",
	...props
}: React.ComponentProps<typeof Button>) {
	const { orientation, scrollNext, canScrollNext } = useCarousel();

	return (
		<Button
			data-slot="carousel-next"
			variant={variant}
			size={size}
			className={cn(
				"col-start-3 rounded-full squircle-none touch-manipulation",
				orientation === "vertical" && "rotate-90",
				className,
			)}
			disabled={!canScrollNext}
			focusableWhenDisabled
			onClick={scrollNext}
			{...props}
		>
			<ChevronRightIcon className={orientation === "horizontal" ? "rtl:rotate-180" : undefined} />
			<span className="sr-only">Next slide</span>
		</Button>
	);
}

Carousel.displayName = "Carousel";
CarouselContent.displayName = "CarouselContent";
CarouselItem.displayName = "CarouselItem";
CarouselPrevious.displayName = "CarouselPrevious";
CarouselNext.displayName = "CarouselNext";

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, useCarousel };
