"use client";

import { TriangleAlert } from "lucide-react";
import type { ManualFile } from "@/components/installation-guide";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogIcon,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/registry/cone-labs/alert-dialog";
import { Button, buttonVariants } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/alert-dialog.json";
import componentCode from "@/registry/cone-labs/dist/alert-dialog.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/alert-dialog.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<AlertDialog>
		<AlertDialogTrigger render={<Button variant="raised">Delete account</Button>} />
		<AlertDialogContent>
			<AlertDialogHeader>
				<AlertDialogIcon>
					<div className="p-2 rounded-full squircle-none flex items-center justify-center shadow-md bg-destructive/10">
						<TriangleAlert className="text-destructive" />
					</div>
					<AlertDialogTitle>Delete your account?</AlertDialogTitle>
				</AlertDialogIcon>
				<AlertDialogDescription>
					Your projects, files and billing history will be permanently deleted. You can’t undo this.
				</AlertDialogDescription>
			</AlertDialogHeader>
			<AlertDialogFooter>
				<AlertDialogCancel>Cancel</AlertDialogCancel>
				<AlertDialogAction className={buttonVariants({ variant: "destructive" })}>
					Delete account
				</AlertDialogAction>
			</AlertDialogFooter>
		</AlertDialogContent>
	</AlertDialog>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Alert Dialog",
		description:
			"A modal dialog that interrupts the user with important content and expects a response.",
		href: "https://ui.shadcn.com/docs/components/alert-dialog",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogIcon, AlertDialogTitle, AlertDialogTrigger } from "@/components/cone-labs/alert-dialog";
import { Button, buttonVariants } from "@/components/cone-labs/button";
import { TriangleAlert } from "lucide-react";`,
		filename: "alert-dialog.tsx",
	},
	installation: {
		componentName: "alert-dialog",
		dependencies: "@base-ui/react lucide-react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
