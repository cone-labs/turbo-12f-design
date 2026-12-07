"use client";
import * as React from "react";

export interface UseAutoBoxOptions {
	includeParentBox?: boolean;
	includeSelfBox?: boolean;
}

export function useAutoHeight<T extends HTMLElement = HTMLDivElement>(
	deps: React.DependencyList = [],
	options: UseAutoBoxOptions = {
		includeParentBox: true,
		includeSelfBox: false,
	},
) {
	const ref = React.useRef<T | null>(null);
	const roRef = React.useRef<ResizeObserver | null>(null);
	const [height, setHeight] = React.useState(0);

	const measure = React.useCallback(() => {
		const el = ref.current;
		if (!el) {
			return 0;
		}

		const base = el.getBoundingClientRect().height || 0;

		let extra = 0;

		if (options.includeParentBox && el.parentElement) {
			const cs = getComputedStyle(el.parentElement);
			const paddingY =
				(Number.parseFloat(cs.paddingTop || "0") || 0) +
				(Number.parseFloat(cs.paddingBottom || "0") || 0);
			const borderY =
				(Number.parseFloat(cs.borderTopWidth || "0") || 0) +
				(Number.parseFloat(cs.borderBottomWidth || "0") || 0);
			const isBorderBox = cs.boxSizing === "border-box";
			if (isBorderBox) {
				extra += paddingY + borderY;
			}
		}

		if (options.includeSelfBox) {
			const cs = getComputedStyle(el);
			const paddingY =
				(Number.parseFloat(cs.paddingTop || "0") || 0) +
				(Number.parseFloat(cs.paddingBottom || "0") || 0);
			const borderY =
				(Number.parseFloat(cs.borderTopWidth || "0") || 0) +
				(Number.parseFloat(cs.borderBottomWidth || "0") || 0);
			const isBorderBox = cs.boxSizing === "border-box";
			if (isBorderBox) {
				extra += paddingY + borderY;
			}
		}

		const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
		const total = Math.ceil((base + extra) * dpr) / dpr;

		return total;
	}, [options.includeParentBox, options.includeSelfBox]);

	// Re-subscribe when the caller's dependencies change. The observer reports the first size as soon as it
	// observes, so the state is only ever set from the observer callback, never synchronously in the effect.
	const depsKey = JSON.stringify(deps);
	const { includeParentBox } = options;

	React.useLayoutEffect(() => {
		const el = ref.current;
		if (!el) {
			return;
		}

		roRef.current?.disconnect();

		const ro = new ResizeObserver(() => {
			const next = measure();
			requestAnimationFrame(() => setHeight(next));
		});

		ro.observe(el);
		if (includeParentBox && el.parentElement) {
			ro.observe(el.parentElement);
		}

		roRef.current = ro;

		return () => {
			ro.disconnect();
			roRef.current = null;
		};
	}, [measure, includeParentBox, depsKey]);

	return {
		ref,
		height,
	};
}
