"use client";
import { Download, FileText, Loader2, Upload, X } from "lucide-react";
import type { ManualFile } from "@/components/installation-guide";
import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentGroup,
	AttachmentMedia,
	AttachmentTitle,
	AttachmentTrigger,
} from "@/registry/cone-labs/attachment";
import generatedProps from "@/registry/cone-labs/dist/attachment.json";
import componentCode from "@/registry/cone-labs/dist/attachment.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/attachment.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<AttachmentGroup className="w-full max-w-2xl">
		<Attachment orientation="horizontal">
			<AttachmentMedia variant="icon">
				<FileText />
			</AttachmentMedia>
			<AttachmentContent>
				<AttachmentTitle>Quarterly Report.pdf</AttachmentTitle>
				<AttachmentDescription>2.4 MB</AttachmentDescription>
			</AttachmentContent>
			<AttachmentActions>
				<AttachmentAction aria-label="Download attachment">
					<Download />
				</AttachmentAction>
				<AttachmentAction aria-label="Remove attachment">
					<X />
				</AttachmentAction>
			</AttachmentActions>
		</Attachment>

		<Attachment orientation="horizontal" state="uploading">
			<AttachmentMedia variant="icon">
				<Loader2 className="motion-safe:animate-spin motion-reduce:animate-pulse" />
			</AttachmentMedia>
			<AttachmentContent>
				<AttachmentTitle>design-system.fig</AttachmentTitle>
				<AttachmentDescription>Uploading · 64%</AttachmentDescription>
			</AttachmentContent>
			<AttachmentActions>
				<AttachmentAction aria-label="Cancel upload">
					<X />
				</AttachmentAction>
			</AttachmentActions>
		</Attachment>

		<Attachment orientation="horizontal" state="idle">
			<AttachmentTrigger aria-label="Add attachment" />
			<AttachmentMedia variant="icon">
				<Upload />
			</AttachmentMedia>
			<AttachmentContent>
				<AttachmentTitle>Add attachment</AttachmentTitle>
				<AttachmentDescription>Up to 10 MB</AttachmentDescription>
			</AttachmentContent>
		</Attachment>
	</AttachmentGroup>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Attachment",
		description:
			"Displays uploaded files, media previews, and actions in horizontal or vertical layouts.",
		href: "https://ui.shadcn.com/docs/components/attachment",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle, AttachmentTrigger } from "@/components/cone-labs/attachment";
import { Download, FileText, Loader2, Upload, X } from "lucide-react";`,
		filename: "attachment.tsx",
	},
	installation: {
		componentName: "attachment",
		dependencies: "@base-ui/react class-variance-authority",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
