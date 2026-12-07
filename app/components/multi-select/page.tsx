"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/optics/dist/multi-select.json";
import componentCode from "@/registry/optics/dist/multi-select.tsx.txt";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/registry/optics/multi-select";
import { Label } from "@/registry/optics/label";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/optics/multi-select.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-col gap-2">
		<Label id="status-label">Status</Label>
		<Select onValuesChange={(values) => console.log(values)}>
			<SelectTrigger
				variant="raised"
				id="status-trigger"
				aria-labelledby="status-label status-trigger"
			>
				<SelectValue placeholder="Select status" />
			</SelectTrigger>
			<SelectContent className="w-full">
				<SelectGroup>
					<SelectLabel>Status</SelectLabel>
					<SelectItem value="ready" color="bg-success">
						Ready
					</SelectItem>
					<SelectItem value="error" color="bg-danger">
						Error
					</SelectItem>
					<SelectItem value="building" color="bg-warning">
						Building
					</SelectItem>
					<SelectItem value="queued" color="bg-muted">
						Queued
					</SelectItem>
					<SelectItem value="provisioning" color="bg-muted">
						Provisioning
					</SelectItem>
					<SelectItem value="canceled" color="bg-muted">
						Canceled
					</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Multi Select",
		description: "Multi select allows the user to select multiple options from a list.",
		href: "https://ui.shadcn.com/docs/components/select",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/optics/multi-select";`,
		filename: "multi-select.tsx",
	},
	installation: {
		componentName: "multi-select",
		dependencies: "@base-ui/react lucide-react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
