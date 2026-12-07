"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/label.json";
import componentCode from "@/registry/cone-labs/dist/label.tsx.txt";
import { Input } from "@/registry/cone-labs/input";
import { Label } from "@/registry/cone-labs/label";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/label.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-col gap-2 max-w-sm">
		<Label htmlFor="email">Email</Label>
		<Input
			id="email"
			type="email"
			variant="raised"
			placeholder="name@example.com"
			autoComplete="email"
		/>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Label",
		description: "Renders an accessible label associated with controls.",
		href: "https://ui.shadcn.com/docs/components/label",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Label } from "@/components/cone-labs/label";
import { Input } from "@/components/cone-labs/input";`,
		filename: "label.tsx",
	},
	installation: {
		componentName: "label",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
