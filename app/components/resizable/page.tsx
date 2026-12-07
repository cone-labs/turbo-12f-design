"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/resizable.json";
import componentCode from "@/registry/cone-labs/dist/resizable.tsx.txt";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/registry/cone-labs/resizable";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/resizable.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<ResizablePanelGroup direction="horizontal" className="max-w-md rounded-lg border bg-background">
		<ResizablePanel defaultSize={50}>
			<div className="flex h-[200px] items-center justify-center p-6">
				<span className="font-semibold">One</span>
			</div>
		</ResizablePanel>
		<ResizableHandle withHandle />
		<ResizablePanel defaultSize={50}>
			<div className="flex h-[200px] items-center justify-center p-6">
				<span className="font-semibold">Two</span>
			</div>
		</ResizablePanel>
	</ResizablePanelGroup>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Resizable",
		description: "Accessible resizable panel groups and layouts with keyboard support.",
		href: "https://ui.shadcn.com/docs/components/resizable",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/cone-labs/resizable";`,
		filename: "resizable.tsx",
	},
	installation: {
		componentName: "resizable",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
