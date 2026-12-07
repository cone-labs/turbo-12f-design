"use client";
import { Mail, Star } from "lucide-react";
import type { ManualFile } from "@/components/installation-guide";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/item.json";
import componentCode from "@/registry/cone-labs/dist/item.tsx.txt";
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemGroup,
	ItemMedia,
	ItemSeparator,
	ItemTitle,
} from "@/registry/cone-labs/item";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/item.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<ItemGroup>
		<Item>
			<ItemMedia variant="icon">
				<Mail />
			</ItemMedia>
			<ItemContent>
				<ItemTitle>New message</ItemTitle>
				<ItemDescription>You have a new message from John Doe</ItemDescription>
			</ItemContent>
			<ItemActions>
				<Button size="sm">View</Button>
			</ItemActions>
		</Item>
		<ItemSeparator />
		<Item>
			<ItemMedia variant="icon">
				<Star />
			</ItemMedia>
			<ItemContent>
				<ItemTitle>Featured item</ItemTitle>
				<ItemDescription>This is a featured item with special content</ItemDescription>
			</ItemContent>
			<ItemActions>
				<Button size="sm" variant="secondary">
					Details
				</Button>
			</ItemActions>
		</Item>
	</ItemGroup>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Item",
		description:
			"A flexible list item component for building complex layouts with media, content, and actions.",
		href: undefined,
		hrefText: undefined,
	},
	content: {
		children: demoComponent,
		imports: `import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from "@/components/cone-labs/item";
import { Button } from "@/components/cone-labs/button";
import { Mail, Star } from "lucide-react";`,
		filename: "item.tsx",
	},
	installation: {
		componentName: "item",
		dependencies: "@base-ui/react class-variance-authority",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
