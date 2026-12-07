"use client";

import type { ManualFile } from "@/components/installation-guide";
import { Checkbox } from "@/registry/cone-labs/checkbox";
import generatedProps from "@/registry/cone-labs/dist/checkbox.json";
import componentCode from "@/registry/cone-labs/dist/checkbox.tsx.txt";
import { Label } from "@/registry/cone-labs/label";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/checkbox.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="w-full flex flex-col items-center justify-center gap-4">
		<div className="flex flex-col items-start gap-4">
			<div className="flex items-center space-x-2">
				<Checkbox id="terms" />
				<Label htmlFor="terms">Accept terms and conditions</Label>
			</div>

			<div className="flex items-center space-x-2">
				<Checkbox id="newsletter" />
				<Label htmlFor="newsletter">Subscribe to newsletter</Label>
			</div>

			<div className="flex items-center space-x-2">
				<Checkbox id="disabled" disabled />
				<Label htmlFor="disabled">Disabled checkbox</Label>
			</div>
		</div>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Checkbox",
		description: "A control that allows the user to toggle between checked and not checked.",
		href: "https://ui.shadcn.com/docs/components/checkbox",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Checkbox } from "@/components/cone-labs/checkbox";
import { Label } from "@/components/cone-labs/label";`,
		filename: "checkbox.tsx",
	},
	installation: {
		componentName: "checkbox",
		dependencies: "@base-ui/react lucide-react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
