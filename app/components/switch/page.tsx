"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/switch.json";
import componentCode from "@/registry/cone-labs/dist/switch.tsx.txt";
import { Label } from "@/registry/cone-labs/label";
import { Switch } from "@/registry/cone-labs/switch";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/switch.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex items-center space-x-2">
		<Switch id="airplane-mode" />
		<Label htmlFor="airplane-mode">Airplane mode</Label>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Switch",
		description: "A control that allows the user to toggle between checked and not checked.",
		href: "https://ui.shadcn.com/docs/components/switch",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Switch } from "@/components/cone-labs/switch";
import { Label } from "@/components/cone-labs/label";`,
		filename: "switch.tsx",
	},
	installation: {
		componentName: "switch",
		dependencies: "@base-ui/react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
