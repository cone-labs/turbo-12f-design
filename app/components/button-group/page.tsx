"use client";

import { Copy, Download, Share2 } from "lucide-react";
import type { ManualFile } from "@/components/installation-guide";
import { Button } from "@/registry/cone-labs/button";
import {
	ButtonGroup,
	ButtonGroupSeparator,
	ButtonGroupText,
} from "@/registry/cone-labs/button-group";
import generatedProps from "@/registry/cone-labs/dist/button-group.json";
import componentCode from "@/registry/cone-labs/dist/button-group.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/button-group.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex items-center justify-center gap-6">
		<ButtonGroup orientation="vertical">
			<Button variant="raised" animation="none">
				<Copy />
				Copy
			</Button>
			<Button variant="raised" animation="colors">
				<Download />
				Download
			</Button>
			<Button variant="raised" animation="colors">
				<Share2 />
				Share
			</Button>
		</ButtonGroup>

		<div className="flex flex-col items-start justify-center gap-6">
			<ButtonGroup>
				<Button variant="raised" animation="colors">
					<Copy />
					Copy
				</Button>
				<Button variant="raised" animation="colors">
					<Download />
					Download
				</Button>
				<Button variant="raised" animation="colors">
					<Share2 />
					Share
				</Button>
			</ButtonGroup>

			<ButtonGroup>
				<ButtonGroupText variant="raised">Actions</ButtonGroupText>
				<ButtonGroupSeparator />
				<Button variant="raised" animation="colors" aria-label="Copy">
					<Copy />
				</Button>
				<Button variant="raised" animation="colors" aria-label="Download">
					<Download />
				</Button>
				<Button variant="raised" animation="colors" aria-label="Share">
					<Share2 />
				</Button>
			</ButtonGroup>
		</div>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Button Group",
		description:
			"A component that groups multiple buttons together with consistent styling and spacing.",
		href: undefined,
		hrefText: undefined,
	},
	content: {
		children: demoComponent,
		imports: `import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/cone-labs/button-group";
import { Button } from "@/components/cone-labs/button";
import { Copy, Download, Share2 } from "lucide-react";`,
		filename: "button-group.tsx",
	},
	installation: {
		componentName: "button-group",
		dependencies: "@base-ui/react class-variance-authority",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
