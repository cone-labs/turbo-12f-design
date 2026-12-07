"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/kbd.json";
import componentCode from "@/registry/cone-labs/dist/kbd.tsx.txt";
import { Kbd, KbdGroup } from "@/registry/cone-labs/kbd";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/kbd.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-col items-center gap-6">
		<div className="flex items-center gap-2">
			<p className="text-sm">Press</p>
			<Kbd useHotkey>⌘</Kbd>
			<Kbd useHotkey>K</Kbd>
			<p className="text-sm">to open search</p>
		</div>

		<div className="flex items-center gap-2">
			<p className="text-sm">Or use</p>
			<KbdGroup>
				<Kbd useHotkey>⌘</Kbd>
				<Kbd useHotkey>K</Kbd>
			</KbdGroup>
		</div>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Kbd",
		description: "A component to display keyboard keys and shortcuts.",
		href: "https://cuicui.day/application-ui/kbd",
		hrefText: "CuiCui",
	},
	content: {
		children: demoComponent,
		imports: `import { Kbd, KbdGroup } from "@/components/cone-labs/kbd";`,
		filename: "kbd.tsx",
	},
	installation: {
		componentName: "kbd",
		dependencies: "clsx tailwind-merge class-variance-authority react-hotkeys-hook",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
