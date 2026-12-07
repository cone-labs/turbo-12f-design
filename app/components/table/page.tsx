"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/table.json";
import componentCode from "@/registry/cone-labs/dist/table.tsx.txt";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/registry/cone-labs/table";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/table.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<Table className="w-full">
		<TableHeader>
			<TableRow>
				<TableHead>Name</TableHead>
				<TableHead>Status</TableHead>
				<TableHead>Role</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			<TableRow>
				<TableCell className="font-medium">John Doe</TableCell>
				<TableCell>Active</TableCell>
				<TableCell>Admin</TableCell>
			</TableRow>
			<TableRow>
				<TableCell className="font-medium">Jane Smith</TableCell>
				<TableCell>Active</TableCell>
				<TableCell>User</TableCell>
			</TableRow>
			<TableRow>
				<TableCell className="font-medium">Bob Johnson</TableCell>
				<TableCell>Inactive</TableCell>
				<TableCell>User</TableCell>
			</TableRow>
		</TableBody>
	</Table>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Table",
		description: "Powerful table and datagrid built on top of the native table element.",
		href: "https://ui.shadcn.com/docs/components/table",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/cone-labs/table";`,
		filename: "table.tsx",
	},
	installation: {
		componentName: "table",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
