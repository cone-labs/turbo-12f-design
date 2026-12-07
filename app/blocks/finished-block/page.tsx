"use client";

import { useState } from "react";
import { ComponentConfig } from "@/app/components/layout";
import type { ComponentConfigData } from "@/app/components/layout";
import type { ManualFile } from "@/components/installation-guide";
import {
	FinishedBlock,
	FinishedBlockCount,
	FinishedBlockHeader,
	FinishedBlockIcon,
	FinishedBlockItem,
	FinishedBlockList,
	FinishedBlockTitle,
} from "@/registry/cone-labs/blocks/finished-block";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/blocks/finished-block.json";
import componentCode from "@/registry/cone-labs/dist/blocks/finished-block.tsx.txt";
import utilsCode from "@/registry/cone-labs/dist/lib/utils.ts.txt";
import componentCss from "@/registry/cone-labs/dist/styles/finished-block.css.txt";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/blocks/finished-block.tsx",
		code: componentCode,
	},
	{
		path: "app/globals.css",
		filename: "Append to your Tailwind stylesheet if missing",
		code: componentCss,
	},
	{
		path: "@/lib/utils.ts",
		filename: "@/lib/utils.ts (if missing)",
		code: utilsCode,
	},
];

const FINISHED_ITEMS = [
	{
		id: "pe-46",
		title: "Polish All Projects divider, chequered contrast, and heatmap cells",
		project: "turbo-12f",
		updated: "14m ago",
	},
	{
		id: "pe-42",
		title: "Add team activity heatmap tooltip and keyboard navigation",
		project: "turbo-12f",
		updated: "3h ago",
	},
	{
		id: "pe-39",
		title: "Sync danger token, layout docs, and Optics accessibility fixes",
		project: "turbo-12f-design",
		updated: "Yesterday",
	},
	{
		id: "pe-35",
		title: "Preserve Settings sidebar state when navigating to Operator tools",
		project: "turbo-12f",
		updated: "2d ago",
	},
];

function FinishedBlockDemo() {
	const [compact, setCompact] = useState(false);
	const rows = compact ? FINISHED_ITEMS.slice(0, 2) : FINISHED_ITEMS;

	return (
		<div className="flex w-full max-w-xl flex-col gap-3">
			<div className="flex items-center justify-end">
				<Button
					type="button"
					size="xs"
					variant="outline"
					onClick={() => setCompact((prev) => !prev)}
				>
					{compact ? "Show all 4" : "Show 2"}
				</Button>
			</div>

			<FinishedBlock aria-labelledby="finished-block-demo-heading">
				<FinishedBlockHeader id="finished-block-demo-heading">
					<FinishedBlockIcon />
					<FinishedBlockTitle>Finished</FinishedBlockTitle>
					<FinishedBlockCount>{rows.length}</FinishedBlockCount>
				</FinishedBlockHeader>
				<FinishedBlockList>
					{rows.map((row) => (
						<FinishedBlockItem key={row.id} className="flex-wrap gap-y-0.5">
							<span className="min-w-0 flex-[1_1_12rem] wrap-anywhere">{row.title}</span>
							<span className="flex flex-wrap gap-x-2 text-xs">
								<span className="text-muted-foreground">{row.project}</span>
								<span className="tabular-nums">{row.updated}</span>
							</span>
						</FinishedBlockItem>
					))}
				</FinishedBlockList>
			</FinishedBlock>
		</div>
	);
}

FinishedBlockDemo.displayName = "FinishedBlockDemo";

const demoImportsAndSetup = `import {
	FinishedBlock,
	FinishedBlockCount,
	FinishedBlockHeader,
	FinishedBlockIcon,
	FinishedBlockItem,
	FinishedBlockList,
	FinishedBlockTitle,
} from "@/components/cone-labs/blocks/finished-block";

const rows = [
	{
		id: "pe-46",
		title: "Polish All Projects divider, chequered contrast, and heatmap cells",
		project: "turbo-12f",
		updated: "14m ago",
	},
	{
		id: "pe-42",
		title: "Add team activity heatmap tooltip and keyboard navigation",
		project: "turbo-12f",
		updated: "3h ago",
	},
];

function FinishedBlockDemo() {
	return (
		<FinishedBlock aria-labelledby="home-finished">
			<FinishedBlockHeader id="home-finished">
				<FinishedBlockIcon />
				<FinishedBlockTitle>Finished</FinishedBlockTitle>
				<FinishedBlockCount>{rows.length}</FinishedBlockCount>
			</FinishedBlockHeader>
			<FinishedBlockList>
				{rows.map((row) => (
					<FinishedBlockItem key={row.id} className="flex-wrap gap-y-0.5">
						<span className="min-w-0 flex-[1_1_12rem] wrap-anywhere">{row.title}</span>
						<span className="flex flex-wrap gap-x-2 text-xs">
							<span className="text-muted-foreground">{row.project}</span>
							<span className="tabular-nums">{row.updated}</span>
						</span>
					</FinishedBlockItem>
				))}
			</FinishedBlockList>
		</FinishedBlock>
	);
}`;

const componentConfig: ComponentConfigData = {
	header: {
		title: "Finished Block",
		description:
			"A framed section for completed work, topped with a two-row racing finish strip and a high-contrast checkered-flag header.",
	},
	content: {
		children: <FinishedBlockDemo />,
		imports: demoImportsAndSetup,
		filename: "finished-block.tsx",
	},
	installation: {
		componentName: "finished-block",
		dependencies: "@base-ui/react clsx tailwind-merge",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
