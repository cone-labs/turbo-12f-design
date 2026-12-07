"use client";
import type { ManualFile } from "@/components/installation-guide";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/sheet.json";
import componentCode from "@/registry/cone-labs/dist/sheet.tsx.txt";
import { Input } from "@/registry/cone-labs/input";
import { Label } from "@/registry/cone-labs/label";
import {
	Sheet,
	SheetClose,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetPopup,
	SheetTitle,
	SheetTrigger,
} from "@/registry/cone-labs/sheet";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/sheet.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<Sheet>
		<SheetTrigger
			render={
				<Button variant="raised" size="lg">
					Open sheet
				</Button>
			}
		/>
		<SheetPopup variant="rounded">
			<SheetHeader>
				<SheetTitle>Edit profile</SheetTitle>
				<SheetDescription>
					Make changes to your profile here. Click save when you’re done.
				</SheetDescription>
			</SheetHeader>
			<div className="grid gap-4 p-4">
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
			<SheetFooter>
				<SheetClose render={<Button type="submit">Save changes</Button>} />
			</SheetFooter>
		</SheetPopup>
	</Sheet>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Sheet",
		description:
			"Extends the Dialog component to display content that complements the main content of the screen.",
		href: "https://ui.shadcn.com/docs/components/sheet",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Button } from "@/components/cone-labs/button";
import { Input } from "@/components/cone-labs/input";
import { Label } from "@/components/cone-labs/label";
import { Sheet, SheetClose, SheetDescription, SheetFooter, SheetHeader, SheetPopup, SheetTitle, SheetTrigger } from "@/components/cone-labs/sheet";`,
		filename: "sheet.tsx",
	},
	installation: {
		componentName: "sheet",
		dependencies: "@base-ui/react class-variance-authority",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
