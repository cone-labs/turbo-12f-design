"use client";

import type { ManualFile } from "@/components/installation-guide";
import { Minus } from "lucide-react";
import {
	Avatar,
	AvatarBadge,
	AvatarFallback,
	AvatarGroup,
	AvatarGroupCount,
	AvatarImage,
	AvatarStack,
} from "@/registry/optics/avatar";
import generatedProps from "@/registry/optics/dist/avatar.json";
import componentCode from "@/registry/optics/dist/avatar.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/optics/avatar.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-col gap-6">
		<div className="flex items-center gap-4">
			<Avatar title="Optics">
				<AvatarImage src="/brand/turbo-12f-icon-dark.svg" alt="turbo-12f" />
				<AvatarFallback>OP</AvatarFallback>
			</Avatar>

			<AvatarStack
				data={[
					{
						image: "https://github.com/agusmayol.png",
						fallback: "AM",
						title: "Agus Mayol",
					},
					{
						image: "https://github.com/clcautomation.png",
						fallback: "CLC",
						title: "CLC Automation",
					},
				]}
			/>
		</div>

		<div className="flex items-center gap-2">
			<AvatarGroup>
				<Avatar title="Agus Mayol">
					<AvatarImage src="https://github.com/agusmayol.png" alt="Agus Mayol" />
					<AvatarFallback>AM</AvatarFallback>
					<AvatarBadge className="bg-success">
						<span className="sr-only">Online</span>
					</AvatarBadge>
				</Avatar>
				<Avatar title="CLC Automation">
					<AvatarImage src="https://github.com/clcautomation.png" alt="CLC Automation" />
					<AvatarFallback>CLC</AvatarFallback>
				</Avatar>
				<Avatar title="Optics">
					<AvatarImage src="/brand/turbo-12f-icon-dark.svg" alt="turbo-12f" />
					<AvatarFallback>OP</AvatarFallback>
					<AvatarBadge className="bg-muted-foreground">
						<Minus />
						<span className="sr-only">Do not disturb</span>
					</AvatarBadge>
				</Avatar>
			</AvatarGroup>
			<AvatarGroupCount>
				+3<span className="sr-only"> more people</span>
			</AvatarGroupCount>
		</div>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Avatar",
		description: "An image element with a fallback for representing the user.",
		href: "https://ui.shadcn.com/docs/components/avatar",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Avatar, AvatarBadge, AvatarGroup, AvatarGroupCount, AvatarImage, AvatarFallback, AvatarStack } from "@/components/optics/avatar";`,
		filename: "avatar.tsx",
	},
	installation: {
		componentName: "avatar",
		dependencies: "@base-ui/react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
