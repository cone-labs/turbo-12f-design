"use client";
import type { ManualFile } from "@/components/installation-guide";
import type { ComponentPropsGroup } from "@/components/props-table";
import { Button } from "@/registry/cone-labs/button";
import componentCode from "@/registry/cone-labs/dist/sonner.tsx.txt";
import { Toaster, toast } from "@/registry/cone-labs/sonner";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/sonner.tsx",
		code: componentCode,
	},
];

const propsData: Array<ComponentPropsGroup> = [
	{
		component: "toast()",
		props: [
			{
				name: "type",
				type: '"success" | "error" | "info" | "warning" | "promise"',
				description: "Type of toast notification.",
			},
			{
				name: "title",
				type: "string",
				description: "Title text for the toast.",
			},
			{
				name: "description",
				type: "string",
				description: "Description text for the toast.",
			},
			{
				name: "button",
				type: "{ label: string, onClick: () => void }",
				description: "Optional button configuration.",
			},
			{
				name: "promise",
				type: "Promise",
				description: "Promise to track for promise-type toasts.",
			},
			{
				name: "loading",
				type: "string (for promise type)",
				description: "Loading message for promise-type toasts.",
			},
			{
				name: "success",
				type: "string (for promise type)",
				description: "Success message for promise-type toasts.",
			},
			{
				name: "duration",
				type: "number (default: 5500)",
				description: "Duration in milliseconds before the toast auto-dismisses.",
			},
		],
	},
];

const demoComponent = (
	<div className="flex flex-wrap items-center justify-center gap-4">
		<Button
			variant="success"
			onClick={() =>
				toast({
					type: "success",
					title: "Changes saved",
					description: "Your profile is up to date.",
				})
			}
		>
			Success
		</Button>
		<Button
			variant="destructive"
			onClick={() =>
				toast({
					type: "error",
					title: "Unable to save",
					description: "Check your connection and try again.",
					button: {
						label: "Try again",
						onClick: () => toast({ type: "success", title: "Changes saved" }),
					},
				})
			}
		>
			Error
		</Button>
		<Button
			variant="info"
			onClick={() =>
				toast({
					type: "info",
					title: "Info",
					description: "Here's some information.",
				})
			}
		>
			Info
		</Button>
		<Button
			variant="warning"
			onClick={() =>
				toast({
					type: "warning",
					title: "Storage almost full",
					description: "You've used 90% of 5 GB.",
				})
			}
		>
			Warning
		</Button>
		<Button
			variant="raised"
			onClick={() =>
				toast({
					type: "promise",
					promise: new Promise((resolve) => {
						setTimeout(resolve, 2000);
					}),
					loading: "Saving…",
					success: "Saved",
					error: "Unable to save. Try again.",
				})
			}
		>
			Promise
		</Button>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Sonner",
		description:
			"An opinionated toast component for React. Supports promises, custom styling, and multiple types.",
		href: "https://ui.shadcn.com/docs/components/sonner",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { toast, Toaster } from "@/components/cone-labs/sonner";
import { Button } from "@/components/cone-labs/button";`,
		filename: "sonner.tsx",
	},
	installation: {
		componentName: "sonner",
		dependencies: "sonner next-themes lucide-react",
		manualFiles: componentFiles,
	},
	props: propsData,
};

export default function Page() {
	return (
		<>
			<ComponentConfig config={componentConfig}>{null}</ComponentConfig>
			<Toaster />
		</>
	);
}
