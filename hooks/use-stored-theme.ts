"use client";

import { useState, useSyncExternalStore } from "react";
import type { ThemeSwitcherValue } from "@/registry/cone-labs/theme-switcher";

const KEY = "theme2";
const EVENT = "theme2-change";

function isThemeSwitcherValue(value: string | null): value is ThemeSwitcherValue {
	return value === "system" || value === "light" || value === "dark";
}

function subscribe(callback: () => void) {
	window.addEventListener("storage", callback);
	window.addEventListener(EVENT, callback);
	return () => {
		window.removeEventListener("storage", callback);
		window.removeEventListener(EVENT, callback);
	};
}

/**
 * The theme switcher's choice. Until the person picks one it is read from localStorage (`theme2`, kept in sync
 * across tabs and by the `theme2-change` event); before hydration it is `fallback`.
 */
export function useStoredThemeSwitch(fallback: ThemeSwitcherValue) {
	const stored = useSyncExternalStore(
		subscribe,
		() => localStorage.getItem(KEY),
		() => null,
	);
	const [chosen, setChosen] = useState<ThemeSwitcherValue | null>(null);
	const value = chosen ?? (isThemeSwitcherValue(stored) ? stored : fallback);
	return [value, setChosen] as const;
}
