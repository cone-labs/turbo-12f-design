"use client";
import generatedProps from "@/registry/cone-labs/dist/input.json";
import componentCode from "@/registry/cone-labs/dist/input.tsx.txt";
import { Input } from "@/registry/cone-labs/input";
import { Label } from "@/registry/cone-labs/label";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles = [
	{
		path: "@/components/cone-labs/input.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-col gap-4">
		<div className="flex flex-col gap-1.5 max-w-md">
			<Label htmlFor="email">Email</Label>
			<Input
				id="email"
				type="email"
				placeholder="name@example.com"
				autoComplete="email"
				variant="raised"
			/>
		</div>

		<div className="flex flex-col gap-1.5 max-w-md">
			<Label htmlFor="password">Password</Label>
			<Input id="password" type="password" autoComplete="current-password" variant="raised" />
		</div>

		<div className="flex flex-col gap-1.5 max-w-md">
			<Label htmlFor="disabled">Disabled</Label>
			<Input id="disabled" type="text" placeholder="Disabled input" variant="raised" disabled />
		</div>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Input",
		description: "Displays a form input field or a component that looks like an input field.",
		href: "https://ui.shadcn.com/docs/components/input",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Input } from "@/components/cone-labs/input";
import { Label } from "@/components/cone-labs/label";`,
		filename: "input.tsx",
	},
	installation: {
		componentName: "input",
		dependencies: "clsx tailwind-merge",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
