"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/select.json";
import componentCode from "@/registry/cone-labs/dist/select.tsx.txt";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/registry/cone-labs/select";
import { Label } from "@/registry/cone-labs/label";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/select.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-col gap-2">
		<Label id="fruit-label">Fruit</Label>
		<Select defaultValue="apple">
			<SelectTrigger
				variant="raised"
				id="fruit-trigger"
				aria-labelledby="fruit-label fruit-trigger"
			>
				<SelectValue placeholder="Select a fruit" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>Fruits</SelectLabel>
					<SelectItem value="apple">Apple</SelectItem>
					<SelectItem value="banana">Banana</SelectItem>
					<SelectItem value="blueberry">Blueberry</SelectItem>
					<SelectItem value="grapes">Grapes</SelectItem>
					<SelectItem value="pineapple">Pineapple</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Select",
		description: "Displays a list of options for the user to pick from—triggered by a button.",
		href: "https://ui.shadcn.com/docs/components/select",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/cone-labs/select";`,
		filename: "select.tsx",
	},
	installation: {
		componentName: "select",
		dependencies: "@base-ui/react lucide-react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
