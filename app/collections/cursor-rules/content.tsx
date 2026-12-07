"use client";

import { ArrowUpRight, Info } from "lucide-react";
import { useState } from "react";
import { DocPage, DocSection } from "@/components/doc";
import { InstallationGuide } from "@/components/installation-guide";
import type { ManualFile } from "@/components/installation-guide";
import { ForesightLink as Link } from "@/components/link";
import { useCookiePreferences } from "@/lib/use-cookie-preferences";
import { Alert, AlertDescription, AlertTitle } from "@/registry/cone-labs/alert";
import { Button } from "@/registry/cone-labs/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/cone-labs/card";
import {
	CodeBlock,
	CodeBlockBody,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockFilename,
	CodeBlockFiles,
	CodeBlockHeader,
	CodeBlockItem,
} from "@/registry/cone-labs/code-block";
import type { CodeBlockData } from "@/registry/cone-labs/code-block";
import {
	Dialog,
	DialogDescription,
	DialogHeader,
	DialogPopup,
	DialogTitle,
	DialogTrigger,
} from "@/registry/cone-labs/dialog";
import backEndCode from "@/registry/cone-labs/dist/cursor/rules/back-end.mdc.txt";
import bulkProcessingCode from "@/registry/cone-labs/dist/cursor/rules/bulk-processing.mdc.txt";
import commitsConventionCode from "@/registry/cone-labs/dist/cursor/rules/commits-convention.mdc.txt";
import frontEndCode from "@/registry/cone-labs/dist/cursor/rules/front-end.mdc.txt";
import generalCode from "@/registry/cone-labs/dist/cursor/rules/general.mdc.txt";
import reactOptimizationCode from "@/registry/cone-labs/dist/cursor/rules/react-optimization.mdc.txt";
import webInterfaceGuidelinesCode from "@/registry/cone-labs/dist/cursor/rules/web-interface-guidelines.mdc.txt";
import { ScrollArea, ScrollBar } from "@/registry/cone-labs/scroll-area";

interface CursorRule {
	name: string;
	title: string;
	description: string;
	code: string;
	path: string;
}

interface McpGuide {
	name: string;
	title: string;
	description: string;
	config: CodeBlockData;
	docsUrl: string;
}

const cursorRules: Array<CursorRule> = [
	{
		name: "cursor-rule-general",
		title: "General",
		description: "General development rules for all prompts.",
		code: generalCode,
		path: ".cursor/rules/general.mdc",
	},
	{
		name: "cursor-rule-front-end",
		title: "Front end",
		description: "Frontend development guidelines and best practices.",
		code: frontEndCode,
		path: ".cursor/rules/front-end.mdc",
	},
	{
		name: "cursor-rule-back-end",
		title: "Back end",
		description: "Backend development guidelines and best practices.",
		code: backEndCode,
		path: ".cursor/rules/back-end.mdc",
	},
	{
		name: "cursor-rule-react-optimization",
		title: "React optimization",
		description: "React optimization rules and performance guidelines.",
		code: reactOptimizationCode,
		path: ".cursor/rules/react-optimization.mdc",
	},
	{
		name: "cursor-rule-web-interface-guidelines",
		title: "Web interface guidelines",
		description: "Guidelines for building accessible, fast, and delightful UIs.",
		code: webInterfaceGuidelinesCode,
		path: ".cursor/rules/web-interface-guidelines.mdc",
	},
	{
		name: "cursor-rule-commits-convention",
		title: "Commits convention",
		description: "Commit message conventions and best practices.",
		code: commitsConventionCode,
		path: ".cursor/rules/commits-convention.mdc",
	},
	{
		name: "cursor-rule-bulk-processing",
		title: "Bulk processing",
		description: "Rules for optimizing bulk processing tasks.",
		code: bulkProcessingCode,
		path: ".cursor/rules/bulk-processing.mdc",
	},
];

const mcps: Array<McpGuide> = [
	{
		name: "shadcn",
		title: "shadcn/ui MCP",
		description:
			"Enables interaction with the shadcn CLI to search, explore, and install components from custom registries like @cone-labs.",
		config: {
			filename: ".cursor/mcp.json",
			code: `{
	"mcpServers": {
        "shadcn": {
            "command": "npx",
            "args": ["shadcn@latest", "mcp"]
        }
    }
}`,
		},
		docsUrl: "https://ui.shadcn.com/docs/mcp",
	},
	{
		name: "next-devtools",
		title: "Next.js DevTools MCP",
		description:
			"Provides tools to diagnose errors, view routes, and get real-time information from your Next.js development server.",
		config: {
			filename: ".cursor/mcp.json",
			code: `{
    "mcpServers": {
        "next-devtools": {
            "command": "npx",
            "args": ["-y", "next-devtools-mcp@latest"]
        }
    }
}`,
		},
		docsUrl: "https://nextjs.org/docs/app/guides/mcp",
	},
	{
		name: "github",
		title: "GitHub MCP",
		description:
			"Integrates GitHub directly into your IDE, allowing you to search code, manage issues, create PRs, and more from Cursor.",
		config: {
			filename: ".cursor/mcp.json",
			code: `{
    "mcpServers": {
        "github": {
            "command": "npx",
            "args": ["-y", "@modelcontextprotocol/server-github"],
            "env": {
                "GITHUB_PERSONAL_ACCESS_TOKEN": "your_token_here"
            }
        }
    }
}`,
		},
		docsUrl: "https://github.com/github/github-mcp-server",
	},
	{
		name: "supabase",
		title: "Supabase MCP",
		description:
			"Connects your IDE with Supabase to manage databases, run migrations, and work with Edge Functions.",
		config: {
			filename: ".cursor/mcp.json",
			code: `{
    "mcpServers": {
        "supabase": {
            "command": "npx",
            "args": [
                "-y",
                "@supabase/mcp-server-supabase@latest",
                "--project-ref=your_project_ref"
            ],
            "env": {
                "SUPABASE_ACCESS_TOKEN": "your_access_token"
            }
        }
    }
}`,
		},
		docsUrl: "https://supabase.com/mcp",
	},
];

export function CursorRulesContent() {
	const { value: selectedPackageManager, setValue: setSelectedPackageManager } =
		useCookiePreferences(cursorRules[0]?.name || "cursor-rule");
	// Open on Manual: the CLI route currently fails for rules.
	const [installationTab, setInstallationTab] = useState("tab2");

	return (
		<DocPage
			title="Cursor rules and MCPs"
			description="Install Cursor rules and MCP servers to bring the turbo-12f guidelines into your editor."
		>
			<Alert>
				<Info />
				<AlertTitle>Install rules manually for now</AlertTitle>
				<AlertDescription>
					Installing rules through the CLI currently fails. Copy each rule from its Manual tab until
					the CLI is fixed.
				</AlertDescription>
			</Alert>
			<DocSection title="Cursor rules">
				<div className="grid items-start gap-6 sm:grid-cols-2">
					{cursorRules.map((rule) => {
						const manualFiles: Array<ManualFile> = [
							{
								path: rule.path,
								code: rule.code,
							},
						];

						return (
							<Dialog key={rule.name}>
								<DialogTrigger className="w-auto! h-full flex items-center justify-center cursor-pointer">
									<Card className="w-full h-full">
										<CardHeader className="flex flex-col items-start justify-start">
											<CardTitle className="text-20 font-medium!">{rule.title}</CardTitle>
											<CardDescription className="text-start text-base font-normal! text-muted-foreground text-pretty">
												{rule.description}
											</CardDescription>
										</CardHeader>
									</Card>
								</DialogTrigger>
								<DialogPopup
									className="max-w-5xl! w-full! max-h-[65vh] overflow-hidden"
									containerClassName="max-w-5xl! w-full! max-h-[65vh] flex flex-col min-h-0 overflow-hidden pb-6"
								>
									<DialogHeader className="shrink-0">
										<DialogTitle className="text-24">{rule.title}</DialogTitle>
										<DialogDescription>{rule.description}</DialogDescription>
									</DialogHeader>
									<ScrollArea
										className="flex-1 min-h-0 w-full overflow-x-hidden"
										maskColor="from-background"
										viewportClassName="overflow-x-hidden"
									>
										<div className="min-w-0">
											<InstallationGuide
												value={selectedPackageManager}
												setValue={setSelectedPackageManager}
												componentName={rule.name}
												installDeps={[]}
												manualFiles={manualFiles}
												installationTab={installationTab}
												handleTabChange={setInstallationTab}
												className="px-0! py-2! w-full min-w-0"
												showUpdateImportPaths={false}
											/>
										</div>
										<ScrollBar orientation="vertical" />
									</ScrollArea>
								</DialogPopup>
							</Dialog>
						);
					})}
				</div>
			</DocSection>

			<DocSection title="MCP servers">
				<div className="grid items-start gap-6 sm:grid-cols-2">
					{mcps.map((mcp) => (
						<Dialog key={mcp.name}>
							<DialogTrigger className="w-auto! h-full flex items-center justify-center cursor-pointer">
								<Card className="w-full h-full">
									<CardHeader className="flex flex-col items-start justify-start">
										<CardTitle className="text-20 font-medium!">{mcp.title}</CardTitle>
										<CardDescription className="text-start text-base font-normal! text-muted-foreground text-pretty">
											{mcp.description}
										</CardDescription>
									</CardHeader>
								</Card>
							</DialogTrigger>
							<DialogPopup
								className="max-w-5xl! w-full! max-h-[65vh] overflow-hidden"
								containerClassName="max-w-5xl! w-full! max-h-[65vh] flex flex-col min-h-0 overflow-hidden pb-6"
							>
								<DialogHeader className="shrink-0">
									<DialogTitle className="text-24">{mcp.title}</DialogTitle>
									<DialogDescription>{mcp.description}</DialogDescription>
								</DialogHeader>
								<ScrollArea
									className="flex-1 min-h-0 w-full overflow-x-hidden"
									maskColor="from-background"
									viewportClassName="overflow-x-hidden"
								>
									<div className="min-w-0 flex flex-col items-end justify-end gap-4">
										<Button
											variant="outline"
											size="sm"
											nativeButton={false}
											render={
												<Link href={mcp.docsUrl} target="_blank" rel="noopener noreferrer">
													Documentation
													<ArrowUpRight className="ms-2 size-4" aria-hidden />
													<span className="sr-only"> (opens in a new tab)</span>
												</Link>
											}
										/>
										<CodeBlock data={[mcp.config]} defaultValue={mcp.config.filename}>
											<CodeBlockHeader>
												<CodeBlockFiles>
													{(item) => (
														<CodeBlockFilename key={item.filename} value={item.filename}>
															{item.filename}
														</CodeBlockFilename>
													)}
												</CodeBlockFiles>
												<CodeBlockCopyButton />
											</CodeBlockHeader>
											<CodeBlockBody>
												{(item) => (
													<CodeBlockItem key={item.filename} value={item.filename}>
														<CodeBlockContent language="json">{item.code}</CodeBlockContent>
													</CodeBlockItem>
												)}
											</CodeBlockBody>
										</CodeBlock>
									</div>
									<ScrollBar orientation="vertical" />
								</ScrollArea>
							</DialogPopup>
						</Dialog>
					))}
				</div>
			</DocSection>
		</DocPage>
	);
}
