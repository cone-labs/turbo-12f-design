"use client";

import { ArrowUpRight, Sparkle } from "lucide-react";
import type { ManualFile } from "@/components/installation-guide";
import { ForesightLink as Link } from "@/components/link";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/button.json";
import componentCode from "@/registry/cone-labs/dist/button.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/button.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-wrap items-center justify-center gap-4">
		<Button>Default</Button>
		<Button variant="decorations">Decorations</Button>
		<Button variant="secondary">Secondary</Button>
		<Button variant="outline">Outline</Button>
		<Button variant="info">Info</Button>
		<Button variant="success">Success</Button>
		<Button variant="warning">Warning</Button>
		<Button variant="muted">Muted</Button>
		<Button variant="ghost">Ghost</Button>
		<Button variant="destructive">Destructive</Button>
		<Button variant="raised">Raised</Button>
		<Button size="lg">Large</Button>
		<Button size="icon-lg" aria-label="Add sparkle">
			<Sparkle />
		</Button>
		<Button size="icon" aria-label="Add sparkle">
			<Sparkle />
		</Button>
		<Button size="icon-sm" aria-label="Add sparkle">
			<Sparkle />
		</Button>
		<Button size="sm">Small</Button>
		<Button
			variant="link"
			nativeButton={false}
			render={
				<Link href="#">
					Link
					<ArrowUpRight size={16} className="-ms-1" />
				</Link>
			}
		/>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Button",
		description: "Displays a button or a component that looks like a button.",
		href: "https://ui.shadcn.com/docs/components/button",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Button } from "@/components/cone-labs/button";
import { Sparkle } from "lucide-react";
import Link from "next/link";`,
		filename: "button.tsx",
	},
	installation: {
		componentName: "button",
		dependencies: "@base-ui/react class-variance-authority",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
