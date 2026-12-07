"use client";
import { Calculator, Calendar, CreditCard, Settings, Smile, User } from "lucide-react";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
	CommandShortcut,
} from "@/registry/cone-labs/command";
import generatedProps from "@/registry/cone-labs/dist/command.json";
import componentCode from "@/registry/cone-labs/dist/command.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles = [
	{
		path: "@/components/cone-labs/command.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<Command className="rounded-lg border shadow-md max-w-md">
		<CommandInput aria-label="Search commands" placeholder="Calendar" />
		<CommandList>
			<CommandEmpty>No results found.</CommandEmpty>
			<CommandGroup heading="Suggestions">
				<CommandItem>
					<Calendar className="me-2 h-4 w-4" />
					<span>Calendar</span>
				</CommandItem>
				<CommandItem>
					<Smile className="me-2 h-4 w-4" />
					<span>Search emoji</span>
				</CommandItem>
				<CommandItem>
					<Calculator className="me-2 h-4 w-4" />
					<span>Calculator</span>
				</CommandItem>
			</CommandGroup>
			<CommandSeparator />
			<CommandGroup heading="Settings">
				<CommandItem>
					<User className="me-2 h-4 w-4" />
					<span>Profile</span>
					<CommandShortcut>⌘P</CommandShortcut>
				</CommandItem>
				<CommandItem>
					<CreditCard className="me-2 h-4 w-4" />
					<span>Billing</span>
					<CommandShortcut>⌘B</CommandShortcut>
				</CommandItem>
				<CommandItem>
					<Settings className="me-2 h-4 w-4" />
					<span>Settings</span>
					<CommandShortcut>⌘S</CommandShortcut>
				</CommandItem>
			</CommandGroup>
		</CommandList>
	</Command>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Command",
		description: "Fast, composable, unstyled command menu for React.",
		href: "https://ui.shadcn.com/docs/components/command",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/cone-labs/command";
import { Calculator, Calendar, CreditCard, Settings, Smile, User } from "lucide-react";`,
		filename: "command.tsx",
	},
	installation: {
		componentName: "command",
		dependencies: "@base-ui/react lucide-react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
