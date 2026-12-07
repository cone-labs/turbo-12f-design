"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/spinner.json";
import componentCode from "@/registry/cone-labs/dist/spinner.tsx.txt";
import { Spinner } from "@/registry/cone-labs/spinner";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/spinner.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex items-center justify-center gap-4">
		<Spinner />
		<Spinner size="size-8" aria-hidden />
		<Spinner size="size-12" aria-hidden />
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Spinner",
		description: "An animated loading spinner component for indicating loading states.",
		href: "https://www.luxeui.com/ui/spinner",
		hrefText: "Luxe",
	},
	content: {
		children: demoComponent,
		imports: `import { Spinner } from "@/components/cone-labs/spinner";`,
		filename: "spinner.tsx",
	},
	installation: {
		componentName: "spinner",
		dependencies: "clsx tailwind-merge",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
