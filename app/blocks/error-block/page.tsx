"use client";

import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { ComponentConfig } from "@/app/components/layout";
import type { ComponentConfigData } from "@/app/components/layout";
import type { ManualFile } from "@/components/installation-guide";
import {
	ErrorBlock,
	ErrorBlockActions,
	ErrorBlockDescription,
	ErrorBlockDetailsContent,
	ErrorBlockDetailsTrigger,
	ErrorBlockFooter,
	ErrorBlockFooterActions,
	ErrorBlockFooterDivider,
	ErrorBlockHeader,
	ErrorBlockStep,
	ErrorBlockSteps,
	ErrorBlockStepsList,
	ErrorBlockStepsTitle,
	ErrorBlockTitle,
} from "@/registry/cone-labs/blocks/error-block";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/blocks/error-block.json";
import componentCode from "@/registry/cone-labs/dist/blocks/error-block.tsx.txt";
import buttonCode from "@/registry/cone-labs/dist/button.tsx.txt";
import utilsCode from "@/registry/cone-labs/dist/lib/utils.ts.txt";
import componentCss from "@/registry/cone-labs/dist/styles/error-block.css.txt";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/blocks/error-block.tsx",
		code: componentCode,
	},
	{
		path: "app/globals.css",
		filename: "Append to your Tailwind stylesheet if missing",
		code: componentCss,
	},
	{
		path: "@/components/cone-labs/button.tsx",
		filename: "@/components/cone-labs/button.tsx (if missing)",
		code: buttonCode,
	},
	{
		path: "@/lib/utils.ts",
		filename: "@/lib/utils.ts (if missing)",
		code: utilsCode,
	},
];

const SAMPLE_TECHNICAL_DETAILS = `endpoint: GET /api/scorecard?days=30
status: 503 Service Unavailable
request_id: req_01JQ7Z9K4M2N8X5V3W6Y1B0C4D
timestamp: 2026-12-03T12:34:56.789Z
cause: dial tcp 10.0.4.18:8080: connect: connection refused (factory-daemon unreachable)`;

function ErrorBlockDemo() {
	const [compact, setCompact] = useState(false);
	const [statusNote, setStatusNote] = useState<string | null>(null);

	return (
		<div className="flex w-full max-w-xl flex-col gap-3">
			<div className="flex items-center justify-between gap-2">
				<span className="text-xs text-muted-foreground">
					{statusNote ?? "Open Technical details to inspect and copy maintainer diagnostics."}
				</span>
				<Button
					type="button"
					size="xs"
					variant="outline"
					onClick={() => setCompact((prev) => !prev)}
				>
					{compact ? "With next steps" : "Compact"}
				</Button>
			</div>

			<ErrorBlock>
				<ErrorBlockHeader>
					<ErrorBlockTitle>The factory could not be reached</ErrorBlockTitle>
					<ErrorBlockDescription>Check the connection and try again.</ErrorBlockDescription>
				</ErrorBlockHeader>

				{!compact && (
					<ErrorBlockSteps>
						<ErrorBlockStepsTitle>What to do next</ErrorBlockStepsTitle>
						<ErrorBlockStepsList>
							<ErrorBlockStep>
								Confirm the factory daemon is running and reachable on your network.
							</ErrorBlockStep>
							<ErrorBlockStep>
								Try the request again once connectivity is restored, or reload the page.
							</ErrorBlockStep>
						</ErrorBlockStepsList>
					</ErrorBlockSteps>
				)}

				<ErrorBlockActions>
					<Button
						type="button"
						variant="outline"
						size="sm"
						onClick={() => setStatusNote("Retried /api/scorecard request.")}
					>
						<RefreshCw aria-hidden="true" className="size-3.5" />
						Try again
					</Button>
					<Button
						type="button"
						variant="ghost"
						size="sm"
						onClick={() => setStatusNote("Triggered page reload action.")}
					>
						Reload page
					</Button>
				</ErrorBlockActions>

				<ErrorBlockFooter>
					<ErrorBlockFooterActions>
						<ErrorBlockDetailsTrigger />
						<ErrorBlockFooterDivider />
						<Button
							type="button"
							variant="ghost"
							size="sm"
							className="text-muted-foreground hover:text-foreground"
							onClick={() => setStatusNote("Opened Report a problem dialog with diagnostics.")}
						>
							Report a problem
						</Button>
					</ErrorBlockFooterActions>
					<ErrorBlockDetailsContent value={SAMPLE_TECHNICAL_DETAILS} />
				</ErrorBlockFooter>
			</ErrorBlock>
		</div>
	);
}

ErrorBlockDemo.displayName = "ErrorBlockDemo";

const demoImportsAndSetup = `import { RefreshCw } from "lucide-react";
import {
	ErrorBlock,
	ErrorBlockActions,
	ErrorBlockDescription,
	ErrorBlockDetailsContent,
	ErrorBlockDetailsTrigger,
	ErrorBlockFooter,
	ErrorBlockFooterActions,
	ErrorBlockFooterDivider,
	ErrorBlockHeader,
	ErrorBlockStep,
	ErrorBlockSteps,
	ErrorBlockStepsList,
	ErrorBlockStepsTitle,
	ErrorBlockTitle,
} from "@/components/cone-labs/blocks/error-block";
import { Button } from "@/components/cone-labs/button";

const technicalDetails = \`endpoint: GET /api/scorecard?days=30
status: 503 Service Unavailable
request_id: req_01JQ7Z9K4M2N8X5V3W6Y1B0C4D
cause: dial tcp 10.0.4.18:8080: connect: connection refused\`;

function ErrorBlockDemo() {
	return (
		<ErrorBlock>
			<ErrorBlockHeader>
				<ErrorBlockTitle>The factory could not be reached</ErrorBlockTitle>
				<ErrorBlockDescription>Check the connection and try again.</ErrorBlockDescription>
			</ErrorBlockHeader>
			<ErrorBlockSteps>
				<ErrorBlockStepsTitle>What to do next</ErrorBlockStepsTitle>
				<ErrorBlockStepsList>
					<ErrorBlockStep>
						Confirm the factory daemon is running and reachable on your network.
					</ErrorBlockStep>
					<ErrorBlockStep>
						Try the request again once connectivity is restored, or reload the page.
					</ErrorBlockStep>
				</ErrorBlockStepsList>
			</ErrorBlockSteps>
			<ErrorBlockActions>
				<Button type="button" variant="outline" size="sm">
					<RefreshCw aria-hidden="true" className="size-3.5" />
					Try again
				</Button>
				<Button type="button" variant="ghost" size="sm">
					Reload page
				</Button>
			</ErrorBlockActions>
			<ErrorBlockFooter>
				<ErrorBlockFooterActions>
					<ErrorBlockDetailsTrigger />
					<ErrorBlockFooterDivider />
					<Button
						type="button"
						variant="ghost"
						size="sm"
						className="text-muted-foreground hover:text-foreground"
					>
						Report a problem
					</Button>
				</ErrorBlockFooterActions>
				<ErrorBlockDetailsContent value={technicalDetails} />
			</ErrorBlockFooter>
		</ErrorBlock>
	);
}`;

const componentConfig: ComponentConfigData = {
	header: {
		title: "Error Block",
		description:
			"Unified error block with a danger kerb, step-by-step guidance, recovery actions, and expandable technical details.",
	},
	content: {
		children: <ErrorBlockDemo />,
		imports: demoImportsAndSetup,
		filename: "error-block.tsx",
	},
	installation: {
		componentName: "error-block",
		dependencies: "@base-ui/react class-variance-authority clsx lucide-react tailwind-merge",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
