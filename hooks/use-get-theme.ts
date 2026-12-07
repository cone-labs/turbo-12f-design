"use client";

import { useTheme } from "next-themes";
import React from "react";
import { useHydrated } from "@/registry/cone-labs/hooks/use-hydrated";

function useActiveTheme(): string | null {
	const { resolvedTheme } = useTheme();
	const mounted = useHydrated();

	return React.useMemo(() => {
		if (!mounted) {
			return null;
		}
		return resolvedTheme || null;
	}, [mounted, resolvedTheme]);
}

export function useIsLight(): boolean {
	const activeTheme = useActiveTheme();
	return activeTheme === "light";
}
