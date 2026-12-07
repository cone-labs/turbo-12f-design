"use client";
import type { ManualFile } from "@/components/installation-guide";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/popover.json";
import componentCode from "@/registry/cone-labs/dist/popover.tsx.txt";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/cone-labs/popover";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/popover.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<Popover>
		<PopoverTrigger render={<Button variant="raised">Open popover</Button>} />
		<PopoverContent>
			<div className="space-y-2">
				<h4 className="font-medium leading-none">Dimensions</h4>
				<p className="text-sm text-muted-foreground">Set the dimensions for the layer.</p>
			</div>
		</PopoverContent>
	</Popover>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Popover",
		description: "Displays rich content in a portal, triggered by a button.",
		href: "https://ui.shadcn.com/docs/components/popover",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Popover, PopoverContent, PopoverTrigger } from "@/components/cone-labs/popover";
import { Button } from "@/components/cone-labs/button";`,
		filename: "popover.tsx",
	},
	installation: {
		componentName: "popover",
		dependencies: "@base-ui/react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
