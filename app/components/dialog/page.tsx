"use client";
import { Button } from "@/registry/cone-labs/button";
import {
	Dialog,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogPopup,
	DialogTitle,
	DialogTrigger,
} from "@/registry/cone-labs/dialog";
import generatedProps from "@/registry/cone-labs/dist/dialog.json";
import componentCode from "@/registry/cone-labs/dist/dialog.tsx.txt";
import { Input } from "@/registry/cone-labs/input";
import { Label } from "@/registry/cone-labs/label";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles = [
	{
		path: "@/components/cone-labs/dialog.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<Dialog>
		<DialogTrigger render={<Button variant="raised">Edit profile</Button>} />
		<DialogPopup>
			<DialogHeader>
				<DialogTitle>Edit profile</DialogTitle>
				<DialogDescription>
					Make changes to your profile here. Click save when you’re done.
				</DialogDescription>
			</DialogHeader>
			<div className="grid gap-4 py-4">
				<div className="grid grid-cols-4 items-center gap-4">
					<Label htmlFor="name" className="text-end">
						Name
					</Label>
					<Input id="name" defaultValue="Pedro Duarte" className="col-span-3" />
				</div>
				<div className="grid grid-cols-4 items-center gap-4">
					<Label htmlFor="username" className="text-end">
						Username
					</Label>
					<Input id="username" defaultValue="@peduarte" className="col-span-3" />
				</div>
			</div>
			<DialogFooter>
				<Button type="submit" variant="default">
					Save changes
				</Button>
			</DialogFooter>
		</DialogPopup>
	</Dialog>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Dialog",
		description:
			"A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.",
		href: "https://ui.shadcn.com/docs/components/dialog",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Dialog, DialogDescription, DialogFooter, DialogHeader, DialogPopup, DialogTitle, DialogTrigger } from "@/components/cone-labs/dialog";
import { Button } from "@/components/cone-labs/button";
import { Input } from "@/components/cone-labs/input";
import { Label } from "@/components/cone-labs/label";`,
		filename: "dialog.tsx",
	},
	installation: {
		componentName: "dialog",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
