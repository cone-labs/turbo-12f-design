"use client";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/drawer.json";
import componentCode from "@/registry/cone-labs/dist/drawer.tsx.txt";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/registry/cone-labs/drawer";
import { Input } from "@/registry/cone-labs/input";
import { Label } from "@/registry/cone-labs/label";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles = [
	{
		path: "@/components/cone-labs/drawer.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<Drawer>
		<DrawerTrigger render={<Button variant="raised">Change email</Button>} />
		<DrawerContent>
			<DrawerHeader>
				<DrawerTitle>Change email</DrawerTitle>
				<DrawerDescription>We’ll send a confirmation link to the new address.</DrawerDescription>
			</DrawerHeader>
			<div className="p-4 pb-0">
				<div className="space-y-4">
					<div className="grid gap-2">
						<Label htmlFor="email">Email</Label>
						<Input id="email" type="email" autoComplete="email" placeholder="name@example.com" />
					</div>
				</div>
			</div>
			<DrawerFooter>
				<Button>Save email</Button>
				<DrawerClose render={<Button variant="raised">Cancel</Button>} />
			</DrawerFooter>
		</DrawerContent>
	</Drawer>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Drawer",
		description: "A drawer component built on top of Vaul.",
		href: "https://ui.shadcn.com/docs/components/drawer",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/cone-labs/drawer";
import { Button } from "@/components/cone-labs/button";
import { Input } from "@/components/cone-labs/input";
import { Label } from "@/components/cone-labs/label";`,
		filename: "drawer.tsx",
	},
	installation: {
		componentName: "drawer",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
