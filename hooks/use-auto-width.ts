"use client";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { DependencyList } from "react";

export interface UseAutoWidthOptions {
	includeParentBox?: boolean;
	includeSelfBox?: boolean;
}

export function useAutoWidth<T extends HTMLElement = HTMLDivElement>(
	deps: DependencyList = [],
	options: UseAutoWidthOptions = {
		includeParentBox: true,
		includeSelfBox: false,
	},
) {
	const ref = useRef<T | null>(null);
	const roRef = useRef<ResizeObserver | null>(null);
	const [width, setWidth] = useState(0);

	const measure = useCallback(() => {
		const el = ref.current;
		if (!el) {
			return 0;
		}

		const base = el.getBoundingClientRect().width || 0;

		let extra = 0;

		if (options.includeParentBox && el.parentElement) {
			const cs = getComputedStyle(el.parentElement);
			const paddingX =
				(Number.parseFloat(cs.paddingLeft || "0") || 0) +
				(Number.parseFloat(cs.paddingRight || "0") || 0);
			const borderX =
				(Number.parseFloat(cs.borderLeftWidth || "0") || 0) +
				(Number.parseFloat(cs.borderRightWidth || "0") || 0);
			const isBorderBox = cs.boxSizing === "border-box";
			if (isBorderBox) {
				extra += paddingX + borderX;
			}
		}

		if (options.includeSelfBox) {
			const cs = getComputedStyle(el);
			const paddingX =
				(Number.parseFloat(cs.paddingLeft || "0") || 0) +
				(Number.parseFloat(cs.paddingRight || "0") || 0);
			const borderX =
				(Number.parseFloat(cs.borderLeftWidth || "0") || 0) +
				(Number.parseFloat(cs.borderRightWidth || "0") || 0);
			const isBorderBox = cs.boxSizing === "border-box";
			if (isBorderBox) {
				extra += paddingX + borderX;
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

	useLayoutEffect(() => {
		const el = ref.current;
		if (!el) {
			return;
		}

		roRef.current?.disconnect();

		const ro = new ResizeObserver(() => {
			const next = measure();
			requestAnimationFrame(() => setWidth(next));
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
		width,
	};
}
