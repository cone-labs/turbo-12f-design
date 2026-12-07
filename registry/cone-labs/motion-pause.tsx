"use client";

import { useSyncExternalStore } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

import { motionPauseStorageKey as storageKey } from "@/registry/cone-labs/lib/motion";
import { Toggle } from "@/registry/cone-labs/toggle";
import type { ToggleProps } from "@/registry/cone-labs/toggle";

/**
 * A page-wide pause for animations that run without end, such as the kerb. Moving content that lasts more than five
 * seconds needs a control like this one (WCAG 2.2.2). The choice is `data-motion="paused"` on <html>, kept in
 * localStorage; render `motionPauseScript` from lib/motion in <head> so a returning visitor's choice applies before
 * first paint.
 */
const changeEvent = "motion-pause-change";

function subscribe(onChange: () => void) {
	window.addEventListener(changeEvent, onChange);
	window.addEventListener("storage", onChange);
	return () => {
		window.removeEventListener(changeEvent, onChange);
		window.removeEventListener("storage", onChange);
	};
}

function setMotionPaused(paused: boolean) {
	if (paused) {
		document.documentElement.dataset.motion = "paused";
		localStorage.setItem(storageKey, "paused");
	} else {
		delete document.documentElement.dataset.motion;
		localStorage.removeItem(storageKey);
	}
	window.dispatchEvent(new Event(changeEvent));
}

/** Whether animations are paused, and a setter. `false` on the server and during hydration. */
export function useMotionPause(): [boolean, (paused: boolean) => void] {
	const paused = useSyncExternalStore(
		subscribe,
		() => localStorage.getItem(storageKey) === "paused",
		() => false,
	);
	return [paused, setMotionPaused];
}

export type MotionPauseToggleProps = Omit<ToggleProps, "pressed" | "onPressedChange" | "children">;

export function MotionPauseToggle(props: MotionPauseToggleProps) {
	const [paused, setPaused] = useMotionPause();
	return (
		<Toggle
			aria-label="Pause animations"
			title={paused ? "Animations paused" : "Pause animations"}
			pressed={paused}
			onPressedChange={setPaused}
			{...props}
		>
			{paused ? <PlayIcon aria-hidden /> : <PauseIcon aria-hidden />}
		</Toggle>
	);
}
