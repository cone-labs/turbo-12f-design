"use client";
import type { ManualFile } from "@/components/installation-guide";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/toast.json";
import componentCode from "@/registry/cone-labs/dist/toast.tsx.txt";
import { Toaster, toast } from "@/registry/cone-labs/toast";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/toast.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-wrap items-center justify-center gap-4">
		<Button
			variant="outline"
			onClick={() =>
				toast.add({
					title: "Event created",
					description: "Monday, January 3rd at 6:00pm",
				})
			}
		>
			Default
		</Button>
		<Button
			variant="success"
			onClick={() =>
				toast.add({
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
				toast.add({
					type: "error",
					title: "Unable to save",
					description: "Check your connection and try again.",
					actionProps: {
						children: "Try again",
						onClick: () => toast.add({ type: "success", title: "Changes saved" }),
					},
				})
			}
		>
			Error
		</Button>
		<Button
			variant="info"
			onClick={() =>
				toast.add({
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
				toast.add({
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
				toast.add({
					type: "loading",
					title: "Saving…",
					description: "Syncing your latest changes.",
				})
			}
		>
			Loading
		</Button>
		<Button
			variant="secondary"
			onClick={() =>
				toast.add({
					title: "Message archived",
					description: "Moved to archive folder.",
					actionProps: {
						children: "Undo",
						onClick: () =>
							toast.add({
								type: "info",
								title: "Restored",
								description: "Message returned to inbox.",
							}),
					},
				})
			}
		>
			With Action
		</Button>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Toast",
		description: "Accessible notification toast manager, viewport, and dismissible message cards.",
		href: "https://ui.shadcn.com/docs/components/toast",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Toaster, toast } from "@/components/cone-labs/toast";
import { Button } from "@/components/cone-labs/button";`,
		filename: "toast.tsx",
	},
	installation: {
		componentName: "toast",
		dependencies: "@base-ui/react lucide-react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return (
		<>
			<ComponentConfig config={componentConfig}>{null}</ComponentConfig>
			<Toaster />
		</>
	);
}
