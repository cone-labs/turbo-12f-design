"use client";
import { motion, useReducedMotion } from "motion/react";
import type { HTMLMotionProps, Transition } from "motion/react";
import * as React from "react";

import { Slot } from "@/registry/optics/helpers/primitives/animate/slot";
import { useAutoHeight } from "@/registry/optics/hooks/use-auto-height";

export type AutoHeightProps = Omit<HTMLMotionProps<"div">, "children"> & {
	children?: React.ReactNode;
	deps?: React.DependencyList;
	transition?: Transition;
	render?: React.ReactElement<{ children?: React.ReactNode }>;
};

function AutoHeight({
	children,
	deps = [],
	transition = { type: "spring", duration: 0.4, bounce: 0 },
	style,
	animate,
	render,
	...props
}: AutoHeightProps) {
	const { ref, height } = useAutoHeight<HTMLDivElement>(deps);
	// Under reduced motion the container takes its new height at once.
	const reduceMotion = useReducedMotion();

	const motionProps = {
		style: { overflow: "hidden", ...style },
		animate: {
			height,
			...(typeof animate === "object" && animate !== null ? animate : {}),
		},
		transition: reduceMotion ? { duration: 0 } : transition,
	};

	if (render) {
		return (
			<Slot {...motionProps} {...(props as Record<string, unknown>)}>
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
