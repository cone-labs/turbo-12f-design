"use client";
import type { ManualFile } from "@/components/installation-guide";
import { Plus } from "lucide-react";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/tooltip.json";
import componentCode from "@/registry/cone-labs/dist/tooltip.tsx.txt";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/registry/cone-labs/tooltip";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/tooltip.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<TooltipProvider>
		<Tooltip>
			<TooltipTrigger
				render={
					<Button variant="raised" size="icon" aria-label="Add to library">
						<Plus />
					</Button>
				}
			/>
			<TooltipContent>
				<p>Add to library</p>
			</TooltipContent>
		</Tooltip>
	</TooltipProvider>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Tooltip",
		description:
			"A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
		href: "https://ui.shadcn.com/docs/components/tooltip",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/cone-labs/tooltip";
import { Button } from "@/components/cone-labs/button";`,
		filename: "tooltip.tsx",
	},
	installation: {
		componentName: "tooltip",
		dependencies: "@base-ui/react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
