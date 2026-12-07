"use client";
import type { ManualFile } from "@/components/installation-guide";
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/cone-labs/avatar";
import { Bubble, BubbleContent } from "@/registry/cone-labs/bubble";
import generatedProps from "@/registry/cone-labs/dist/message.json";
import componentCode from "@/registry/cone-labs/dist/message.tsx.txt";
import {
	Message,
	MessageAvatar,
	MessageContent,
	MessageFooter,
	MessageGroup,
	MessageHeader,
} from "@/registry/cone-labs/message";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/message.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<MessageGroup className="w-full max-w-md">
		<Message align="start">
			<MessageAvatar>
				<Avatar className="ring-0">
					<AvatarImage src="/brand/turbo-12f-icon-dark.svg" alt="turbo-12f" />
					<AvatarFallback>OP</AvatarFallback>
				</Avatar>
			</MessageAvatar>
			<MessageContent>
				<MessageHeader>turbo-12f Assistant</MessageHeader>
				<Bubble variant="muted">
					<BubbleContent>
						Here is the structured message layout with aligned avatar, header, and footer slots.
					</BubbleContent>
				</Bubble>
				<MessageFooter>10:42 AM</MessageFooter>
			</MessageContent>
		</Message>

		<Message align="end">
			<MessageAvatar>
				<Avatar className="ring-0">
					<AvatarFallback>AM</AvatarFallback>
				</Avatar>
			</MessageAvatar>
			<MessageContent>
				<MessageHeader>You</MessageHeader>
				<Bubble>
					<BubbleContent>
						Looks great! Everything aligns cleanly on both start and end sides.
					</BubbleContent>
				</Bubble>
				<MessageFooter>10:43 AM</MessageFooter>
			</MessageContent>
		</Message>
	</MessageGroup>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Message",
		description:
			"Structured chat message container with header, avatar, content, and footer slots.",
		href: "https://ui.shadcn.com/docs/components/message",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/cone-labs/avatar";
import { Bubble, BubbleContent } from "@/components/cone-labs/bubble";
import {
	Message,
	MessageAvatar,
	MessageContent,
	MessageFooter,
	MessageGroup,
	MessageHeader,
} from "@/components/cone-labs/message";`,
		filename: "message.tsx",
	},
	installation: {
		componentName: "message",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
