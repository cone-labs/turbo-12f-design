"use client";

import type { ManualFile } from "@/components/installation-guide";
import { Calendar } from "@/registry/cone-labs/calendar";
import generatedProps from "@/registry/cone-labs/dist/calendar.json";
import componentCode from "@/registry/cone-labs/dist/calendar.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/calendar.tsx",
		code: componentCode,
	},
];

const demoComponent = <Calendar mode="single" className="rounded-md border !bg-background" />;

const componentConfig: ComponentConfigData = {
	header: {
		title: "Calendar",
		description: "A month grid for picking a date or range.",
		href: "https://ui.shadcn.com/docs/components/calendar",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Calendar } from "@/components/cone-labs/calendar";`,
		filename: "calendar.tsx",
	},
	installation: {
		componentName: "calendar",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
