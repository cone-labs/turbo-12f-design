"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/textarea.json";
import componentCode from "@/registry/cone-labs/dist/textarea.tsx.txt";
import { Label } from "@/registry/cone-labs/label";
import { Textarea } from "@/registry/cone-labs/textarea";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/textarea.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="w-full flex flex-col items-center justify-center gap-4">
		<div className="w-full flex flex-col gap-2 max-w-sm">
			<Label htmlFor="message">Your message</Label>
			<Textarea id="message" placeholder="Type your message here." variant="raised" />
		</div>

		<div className="w-full flex flex-col gap-2 max-w-sm">
			<Label htmlFor="disabled">Disabled</Label>
			<Textarea id="disabled" placeholder="Disabled textarea" variant="raised" disabled />
		</div>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Textarea",
		description: "Displays a form textarea or a component that looks like a textarea.",
		href: "https://ui.shadcn.com/docs/components/textarea",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Textarea } from "@/components/cone-labs/textarea";
import { Label } from "@/components/cone-labs/label";`,
		filename: "textarea.tsx",
	},
	installation: {
		componentName: "textarea",
		dependencies: "clsx tailwind-merge",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
