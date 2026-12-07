"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/progress.json";
import componentCode from "@/registry/cone-labs/dist/progress.tsx.txt";
import { Progress } from "@/registry/cone-labs/progress";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/progress.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="w-full max-w-md space-y-4">
		<Progress value={33} aria-label="Upload progress" />
		<Progress value={66} aria-label="Sync progress" />
		<Progress value={100} aria-label="Backup progress" />
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Progress",
		description: "Displays an indicator showing the completion progress of a task.",
		href: "https://ui.shadcn.com/docs/components/progress",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Progress } from "@/components/cone-labs/progress";`,
		filename: "progress.tsx",
	},
	installation: {
		componentName: "progress",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
