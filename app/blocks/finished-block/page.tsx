"use client";

import { useState } from "react";
import { ComponentConfig, type ComponentConfigData } from "@/app/components/layout";
import type { ManualFile } from "@/components/installation-guide";
import {
	FinishedBlock,
	FinishedBlockCount,
	FinishedBlockHeader,
	FinishedBlockIcon,
	FinishedBlockItem,
	FinishedBlockList,
	FinishedBlockTitle,
} from "@/registry/optics/blocks/finished-block";
import { Button } from "@/registry/optics/button";
import generatedProps from "@/registry/optics/dist/blocks/finished-block.json";
import componentCode from "@/registry/optics/dist/blocks/finished-block.tsx.txt";

const componentFiles: ManualFile[] = [
	{
		path: "@/components/optics/blocks/finished-block.tsx",
		code: componentCode,
	},
];

const FINISHED_ITEMS = [
	{
		id: "pr-46",
		title: "Polish All Projects divider, chequered contrast, and heatmap cells",
		project: "turbo-12f",
		updated: "14m ago",
	},
	{
		id: "pr-42",
		title: "Add team activity heatmap tooltip and keyboard navigation",
		project: "turbo-12f",
		updated: "3h ago",
	},
	{
		id: "pr-39",
		title: "Sync danger token, layout docs, and Optics accessibility fixes",
		project: "turbo-12f-design",
		updated: "Yesterday",
	},
	{
		id: "pr-35",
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
						<FinishedBlockItem
							key={row.id}
							render={<a href={`#${row.id}`} onClick={(e) => e.preventDefault()} />}
						>
							<span className="min-w-0 flex-1 truncate">{row.title}</span>
							<span className="shrink-0 text-xs text-muted-foreground/80">{row.project}</span>
							<span className="shrink-0 text-xs tabular-nums">{row.updated}</span>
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
} from "@/components/optics/blocks/finished-block";

const rows = [
	{
		id: "pr-46",
		title: "Polish All Projects divider, chequered contrast, and heatmap cells",
		project: "turbo-12f",
		updated: "14m ago",
	},
	{
		id: "pr-42",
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
					<FinishedBlockItem key={row.id} render={<a href={\`#\${row.id}\`} />}>
						<span className="min-w-0 flex-1 truncate">{row.title}</span>
						<span className="shrink-0 text-xs text-muted-foreground/80">{row.project}</span>
						<span className="shrink-0 text-xs tabular-nums">{row.updated}</span>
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
