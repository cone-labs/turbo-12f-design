"use client";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { ThemeAnimationType, useModeAnimation } from "react-theme-switch-animation";
import type { ManualFile } from "@/components/installation-guide";
import { useHydrated } from "@/registry/cone-labs/hooks/use-hydrated";
import { useStoredThemeSwitch } from "@/hooks/use-stored-theme";
import type { ComponentPropsGroup } from "@/components/props-table";
import componentCode from "@/registry/cone-labs/dist/theme-switcher.tsx.txt";
import { ThemeSwitcher } from "@/registry/cone-labs/theme-switcher";
import type { ThemeSwitcherValue } from "@/registry/cone-labs/theme-switcher";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/theme-switcher.tsx",
		code: componentCode,
	},
];

const propsData: Array<ComponentPropsGroup> = [
	{
		component: "<ThemeSwitcher />",
		props: [
			{
				name: "className",
				type: "string",
				description: "Additional CSS classes to apply to the theme switcher.",
			},
			{
				name: "value",
				type: '"system" | "light" | "dark"',
				description: "Current theme value (controlled). Use with onChange.",
			},
			{
				name: "onChange",
				type: "(theme: string) => void",
				description: "Callback function called when theme changes.",
			},
			{
				name: "defaultValue",
				type: '"system" | "light" | "dark" (default: "system")',
				description: "Default theme value (uncontrolled).",
			},
		],
	},
];

function ThemeSwitcherDemo() {
	const mounted = useHydrated();
	const [themeSwitch, setThemeSwitch] = useStoredThemeSwitch("system");
	const { theme, setTheme, resolvedTheme, systemTheme } = useTheme();

	const checkTheme = () => {
		let currentTheme = resolvedTheme;

		if (currentTheme === "system") {
			currentTheme = systemTheme;
		}
		return currentTheme !== "light";
	};
	const isCurrentlyDark = checkTheme();
	const { ref, toggleSwitchTheme } = useModeAnimation({
		animationType: ThemeAnimationType.BLUR_CIRCLE,
		isDarkMode: isCurrentlyDark,
		onDarkModeChange: () => {},
	});

	const handleSetTheme = (newTheme: ThemeSwitcherValue) => {
		setThemeSwitch(newTheme);

		const notifyThemeChange = () => {
			if (typeof window !== "undefined") {
				window.dispatchEvent(new Event("theme2-change"));
				document.cookie = `theme-preference=${newTheme}; path=/; max-age=31536000`;
			}
		};

		const willBeDark = newTheme === "system" ? systemTheme === "dark" : newTheme === "dark";

		if (isCurrentlyDark !== willBeDark) {
			void toggleSwitchTheme();
		}

		setTheme(newTheme);

		setTimeout(() => {
			localStorage.setItem("theme2", newTheme);
			notifyThemeChange();
		}, 200);
	};

	useEffect(() => {
		if (mounted && themeSwitch === "system") {
			if (theme !== "system") {
				setTheme("system");
			}
		}
	}, [mounted, themeSwitch, theme, setTheme]);

	return (
		<div className="flex flex-col items-center justify-center gap-2">
			<ThemeSwitcher
				ref={(node) => {
					// The animation library only reads getBoundingClientRect, but types its ref as a button.
					// oxlint-disable-next-line typescript/no-unsafe-type-assertion, quality/no-chained-type-assertions
					ref.current = node as unknown as HTMLButtonElement | null;
				}}
				defaultValue={themeSwitch}
				onChange={handleSetTheme}
				value={themeSwitch}
			/>
			<p className="text-sm text-muted-foreground">
				Current: <span className="font-medium text-foreground">{themeSwitch}</span>
			</p>
		</div>
	);
}

const componentConfig: ComponentConfigData = {
	header: {
		title: "Theme Switcher",
		description:
			"A theme switcher component with smooth animations between light, dark, and system modes.",
		href: "https://21st.dev/community/components/ncdai/theme-switcher-1/default",
		hrefText: "21st.dev",
	},
	content: {
		children: <ThemeSwitcherDemo />,
		imports: `import { ThemeSwitcher } from "@/components/cone-labs/theme-switcher";
import { useTheme } from "next-themes";
import { useModeAnimation, ThemeAnimationType } from "react-theme-switch-animation";
import * as React from "react";`,
		filename: "theme-switcher.tsx",
	},
	installation: {
		componentName: "theme-switcher",
		dependencies: "motion lucide-react",
		manualFiles: componentFiles,
	},
	props: propsData,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
