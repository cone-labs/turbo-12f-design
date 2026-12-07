import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useHydrated } from "@/registry/cone-labs/hooks/use-hydrated";
import { getCookie, setCookie } from "@/lib/cookies";

export interface PackageManagerCommand {
	label: string;
	code: string;
}

function generateCommands(componentName: string): Array<PackageManagerCommand> {
	const registryPrefix = process.env.NEXT_PUBLIC_REGISTRY_PREFIX || "@cone-labs";

	return [
		{
			label: "pnpm",
			code: `pnpm dlx shadcn@latest add ${registryPrefix}/${componentName}`,
		},
		{
			label: "npm",
			code: `npx shadcn@latest add ${registryPrefix}/${componentName}`,
		},
		{
			label: "yarn",
			code: `yarn shadcn@latest add ${registryPrefix}/${componentName}`,
		},
		{
			label: "bun",
			code: `bunx --bun shadcn@latest add ${registryPrefix}/${componentName}`,
		},
	];
}

const subscribeNever = () => () => {};

/** A cookie as an external value: `null` on the server and during hydration, the cookie's value afterwards. */
function useCookie(name: string): string | null {
	return useSyncExternalStore(
		subscribeNever,
		() => getCookie(name),
		() => null,
	);
}

export function useCookiePreferences(
	componentName: string,
	_installDeps: Array<PackageManagerCommand> = [],
) {
	const commands = useMemo(() => generateCommands(componentName), [componentName]);
	const mounted = useHydrated();

	const savedPackageManager = useCookie("preferred-package-manager");
	const savedInstallationTab = useCookie("preferred-installation-tab");
	const [chosenPackageManager, setValue] = useState<string | null>(null);
	const [chosenTab, setInstallationTab] = useState<string | null>(null);

	const value =
		chosenPackageManager ??
		(savedPackageManager && commands.some((c) => c.label === savedPackageManager)
			? savedPackageManager
			: commands[0]?.label || "");
	const installationTab =
		chosenTab ??
		(savedInstallationTab === "tab1" || savedInstallationTab === "tab2"
			? savedInstallationTab
			: "tab1");

	// Persist the choice (and the defaults, once) to the cookies after hydration.
	useEffect(() => {
		if (mounted) {
			setCookie("preferred-package-manager", value);
		}
	}, [value, mounted]);

	useEffect(() => {
		if (mounted) {
			setCookie("preferred-installation-tab", installationTab);
		}
	}, [installationTab, mounted]);

	const handleTabChange = useCallback((newTab: string) => {
		setInstallationTab(newTab);
	}, []);

	return {
		mounted,
		value,
		setValue,
		installationTab,
		handleTabChange,
	};
}
