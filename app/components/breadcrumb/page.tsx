"use client";

import { Slash } from "lucide-react";
import type { ManualFile } from "@/components/installation-guide";
import { ForesightLink as Link } from "@/components/link";
import {
	Breadcrumb,
	BreadcrumbEllipsis,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/registry/cone-labs/breadcrumb";
import generatedProps from "@/registry/cone-labs/dist/breadcrumb.json";
import componentCode from "@/registry/cone-labs/dist/breadcrumb.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/breadcrumb.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-col items-center justify-center gap-4">
		<Breadcrumb>
			<BreadcrumbList>
				<BreadcrumbItem>
					<BreadcrumbLink render={<Link href="/">Home</Link>} />
				</BreadcrumbItem>
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					<BreadcrumbLink render={<Link href="/components">Components</Link>} />
				</BreadcrumbItem>
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					<BreadcrumbPage>Breadcrumb</BreadcrumbPage>
				</BreadcrumbItem>
			</BreadcrumbList>
		</Breadcrumb>

		<Breadcrumb>
			<BreadcrumbList>
				<BreadcrumbItem>
					<BreadcrumbLink render={<Link href="/">Home</Link>} />
				</BreadcrumbItem>
				<BreadcrumbSeparator>
					<Slash />
				</BreadcrumbSeparator>
				<BreadcrumbItem>
					<BreadcrumbEllipsis />
				</BreadcrumbItem>
				<BreadcrumbSeparator>
					<Slash />
				</BreadcrumbSeparator>
				<BreadcrumbItem>
					<BreadcrumbPage>Current</BreadcrumbPage>
				</BreadcrumbItem>
			</BreadcrumbList>
		</Breadcrumb>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Breadcrumb",
		description: "Displays the path to the current resource using a hierarchy of links.",
		href: "https://ui.shadcn.com/docs/components/breadcrumb",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/cone-labs/breadcrumb";
import { Slash } from "lucide-react";
import Link from "next/link";`,
		filename: "breadcrumb.tsx",
	},
	installation: {
		componentName: "breadcrumb",
		dependencies: "@base-ui/react lucide-react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
