"use client";
import {
	ContextMenu,
	ContextMenuCheckboxItem,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuLabel,
	ContextMenuRadioGroup,
	ContextMenuRadioItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuSub,
	ContextMenuSubContent,
	ContextMenuSubTrigger,
	ContextMenuTrigger,
} from "@/registry/cone-labs/context-menu";
import generatedProps from "@/registry/cone-labs/dist/context-menu.json";
import componentCode from "@/registry/cone-labs/dist/context-menu.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles = [
	{
		path: "@/components/cone-labs/context-menu.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<ContextMenu>
		<ContextMenuTrigger>
			<div className="bg-muted rounded-lg p-8 border border-dashed flex items-center justify-center">
				<p className="text-muted-foreground text-sm select-none">
					Right-click or press Shift+F10 to open the menu
				</p>
			</div>
		</ContextMenuTrigger>
		<ContextMenuContent className="w-52">
			<ContextMenuItem inset>
				Back
				<ContextMenuShortcut>⌘[</ContextMenuShortcut>
			</ContextMenuItem>
			<ContextMenuItem inset disabled>
				Forward
				<ContextMenuShortcut>⌘]</ContextMenuShortcut>
			</ContextMenuItem>
			<ContextMenuItem inset>
				Reload
				<ContextMenuShortcut>⌘R</ContextMenuShortcut>
			</ContextMenuItem>
			<ContextMenuSub>
				<ContextMenuSubTrigger inset>More tools</ContextMenuSubTrigger>
				<ContextMenuSubContent className="w-44">
					<ContextMenuItem>Save page…</ContextMenuItem>
					<ContextMenuItem>Create shortcut…</ContextMenuItem>
					<ContextMenuItem>Name window…</ContextMenuItem>
					<ContextMenuSeparator />
					<ContextMenuItem>Developer tools</ContextMenuItem>
					<ContextMenuSeparator />
					<ContextMenuItem variant="destructive">Delete</ContextMenuItem>
				</ContextMenuSubContent>
			</ContextMenuSub>
			<ContextMenuSeparator />
			<ContextMenuCheckboxItem checked>Show bookmarks</ContextMenuCheckboxItem>
			<ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
			<ContextMenuSeparator />
			<ContextMenuRadioGroup value="pedro">
				<ContextMenuLabel inset>People</ContextMenuLabel>
				<ContextMenuRadioItem value="pedro">Pedro Duarte</ContextMenuRadioItem>
				<ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
			</ContextMenuRadioGroup>
		</ContextMenuContent>
	</ContextMenu>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Context Menu",
		description: "Displays a menu to the user triggered by right-clicking or long-pressing.",
		href: "https://ui.shadcn.com/docs/components/context-menu",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/cone-labs/context-menu";`,
		filename: "context-menu.tsx",
	},
	installation: {
		componentName: "context-menu",
		dependencies: "@base-ui/react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
