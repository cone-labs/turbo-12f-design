import { ForesightManager } from "js.foresight";
import type { ForesightCallback, ForesightRegisterOptionsWithoutElement } from "js.foresight";
import { useEffect, useEffectEvent } from "react";

type ForesightOptions = Omit<ForesightRegisterOptionsWithoutElement, "callback">;

/**
 * Registers `element` with ForesightJS while it is mounted and unregisters it afterwards. The element is passed
 * in (from a callback ref held in state) so nothing reads or writes a ref during render.
 */
export default function useForesight<T extends HTMLElement>(
	element: T | null,
	callback: ForesightCallback,
	{ hitSlop, name, meta, reactivateAfter, unregisterOnCallback }: ForesightOptions = {},
) {
	const onPredicted = useEffectEvent(callback);

	useEffect(() => {
		if (!element) {
			return;
		}

		ForesightManager.instance.register({
			element,
			callback: (info) => onPredicted(info),
			hitSlop,
			name,
			meta,
			reactivateAfter,
			unregisterOnCallback,
		});

		return () => ForesightManager.instance.unregister(element);
	}, [element, hitSlop, name, meta, reactivateAfter, unregisterOnCallback]);
}
