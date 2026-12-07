"use client";
import { Bold, Italic, Underline } from "lucide-react";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/toggle-group.json";
import componentCode from "@/registry/cone-labs/dist/toggle-group.tsx.txt";
import { ToggleGroup, ToggleGroupItem } from "@/registry/cone-labs/toggle-group";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/toggle-group.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<ToggleGroup multiple>
		<ToggleGroupItem value="bold" aria-label="Toggle bold">
			<Bold className="h-4 w-4" />
		</ToggleGroupItem>
		<ToggleGroupItem value="italic" aria-label="Toggle italic">
			<Italic className="h-4 w-4" />
		</ToggleGroupItem>
		<ToggleGroupItem value="underline" aria-label="Toggle underline">
			<Underline className="h-4 w-4" />
		</ToggleGroupItem>
	</ToggleGroup>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Toggle Group",
		description: "A set of two-state buttons that can be toggled on or off.",
		href: "https://ui.shadcn.com/docs/components/toggle-group",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { ToggleGroup, ToggleGroupItem } from "@/components/cone-labs/toggle-group";
import { Bold, Italic, Underline } from "lucide-react";`,
		filename: "toggle-group.tsx",
	},
	installation: {
		componentName: "toggle-group",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
