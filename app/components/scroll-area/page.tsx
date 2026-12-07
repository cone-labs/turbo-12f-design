"use client";
import type { ManualFile } from "@/components/installation-guide";
import type { ComponentPropsGroup } from "@/components/props-table";
import useHasPrimaryTouchCode from "@/registry/cone-labs/dist/hooks/use-has-primary-touch.ts.txt";
import utilsCode from "@/registry/cone-labs/dist/lib/utils.ts.txt";
import componentCode from "@/registry/cone-labs/dist/scroll-area.tsx.txt";
import { ScrollArea } from "@/registry/cone-labs/scroll-area";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/scroll-area.tsx",
		code: componentCode,
	},
	{
		path: "@/components/cone-labs/lib/utils.ts",
		code: utilsCode,
	},
	{
		path: "@/components/cone-labs/hooks/use-has-primary-touch.ts",
		code: useHasPrimaryTouchCode,
	},
];

const propsData: Array<ComponentPropsGroup> = [
	{
		component: "<ScrollArea />",
		props: [
			{
				name: "className",
				type: "string",
				description: "Additional CSS classes to apply to the scroll area.",
			},
			{
				name: "scrollHideDelay",
				type: "number (default: 0)",
				description: "Delay in milliseconds before hiding the scrollbar.",
			},
			{
				name: "viewportClassName",
				type: "string",
				description: "CSS classes for the viewport element.",
			},
			{
				name: "maskClassName",
				type: "string",
				description: "CSS classes for the fade mask elements.",
			},
			{
				name: "maskHeight",
				type: "number (default: 30)",
				description: "Height of the fade mask in pixels.",
			},
			{
				name: "maskColor",
				type: "string",
				description: "Color for the fade mask effect.",
			},
		],
	},
];

const demoComponent = (
	<ScrollArea className="h-72 w-48 rounded-md border bg-background">
		<div className="p-4">
			<h4 className="mb-4 text-sm font-medium leading-none">Tags</h4>
			{Array.from({ length: 50 }).map((_, i) => (
				<div key={i} className="text-sm py-1">
					Tag {i + 1}
				</div>
			))}
		</div>
	</ScrollArea>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Scroll Area",
		description: "Augments native scroll functionality for custom, cross-browser styling.",
		href: "https://ui.shadcn.com/docs/components/scroll-area",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { ScrollArea } from "@/components/cone-labs/scroll-area";`,
		filename: "scroll-area.tsx",
	},
	installation: {
		componentName: "scroll-area",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: propsData,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
