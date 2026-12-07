"use client";
import type { ManualFile } from "@/components/installation-guide";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/timezone.json";
import componentCode from "@/registry/cone-labs/dist/timezone.tsx.txt";
import { Timezone } from "@/registry/cone-labs/timezone";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/timezone.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<Timezone
		timestamp={Date.now() - 5 * 60 * 1000}
		render={<Button variant="raised">Open timezone</Button>}
	/>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Timezone",
		description: "Display the current timezone and relative time from a given timestamp.",
		href: "https://ui.shadcn.com/docs/components/tooltip",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Timezone } from "@/components/cone-labs/timezone";
import { Button } from "@/components/cone-labs/button";`,
		filename: "timezone.tsx",
	},
	installation: {
		componentName: "timezone",
		dependencies: "@base-ui/react ms",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
