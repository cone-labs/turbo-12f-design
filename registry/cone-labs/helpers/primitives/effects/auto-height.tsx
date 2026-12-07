"use client";
import { motion, useReducedMotion } from "motion/react";
import type { HTMLMotionProps, Transition } from "motion/react";
import * as React from "react";

import { Slot } from "@/registry/cone-labs/helpers/primitives/animate/slot";
import { useAutoHeight } from "@/registry/cone-labs/hooks/use-auto-height";
import { spring } from "@/registry/cone-labs/lib/motion";

export type AutoHeightProps = Omit<HTMLMotionProps<"div">, "children"> & {
	children?: React.ReactNode;
	deps?: React.DependencyList;
	transition?: Transition;
	render?: React.ReactElement<{ children?: React.ReactNode }>;
};

// Height re-lays out every frame, so it takes the effects spring: no overshoot, shorter.
const heightSpring: Transition = spring("effects-default");

function AutoHeight({
	children,
	deps = [],
	transition = heightSpring,
	style,
	animate,
	render,
	...props
}: AutoHeightProps) {
	const { ref, height } = useAutoHeight<HTMLDivElement>(deps);
	// Under reduced motion the container takes its new height at once.
	const reduceMotion = useReducedMotion();

	// Variant labels (strings or arrays) can't be merged with the measured height.
	const isTarget = typeof animate === "object" && animate !== null && !Array.isArray(animate);
	const motionProps = {
		style: { overflow: "hidden", ...style },
		animate: isTarget ? { height, ...animate } : { height },
		transition: reduceMotion ? { duration: 0 } : transition,
	};

	if (render) {
		return (
			<Slot {...motionProps} {...props}>
				{React.cloneElement(render, {
					children: (
						<>
							{render.props.children}
							<div ref={ref}>{children}</div>
						</>
					),
				})}
			</Slot>
		);
	}

	return (
		<motion.div {...motionProps} {...props}>
			<div ref={ref}>{children}</div>
		</motion.div>
	);
}

export { AutoHeight };
