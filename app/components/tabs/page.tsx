"use client";
import type { ManualFile } from "@/components/installation-guide";
import { Button } from "@/registry/cone-labs/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/registry/cone-labs/card";
import highlightCode from "@/registry/cone-labs/dist/helpers/primitives/effects/highlight.tsx.txt";
import controlledStateCode from "@/registry/cone-labs/dist/hooks/use-controlled-state.ts.txt";
import getStrictContextCode from "@/registry/cone-labs/dist/lib/get-strict-context.tsx.txt";
import utilsCode from "@/registry/cone-labs/dist/lib/utils.ts.txt";
import generatedProps from "@/registry/cone-labs/dist/tabs.json";
import componentCode from "@/registry/cone-labs/dist/tabs.tsx.txt";
import { Input } from "@/registry/cone-labs/input";
import { Label } from "@/registry/cone-labs/label";
import { Tabs, TabsContent, TabsContents, TabsList, TabsTrigger } from "@/registry/cone-labs/tabs";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/tabs.tsx",
		code: componentCode,
	},
	{
		path: "@/components/cone-labs/helpers/primitives/effects/highlight.tsx",
		code: highlightCode,
	},
	{
		path: "@/components/cone-labs/hooks/use-controlled-state.ts",
		code: controlledStateCode,
	},
	{
		path: "@/components/cone-labs/lib/utils.ts",
		code: utilsCode,
	},
	{
		path: "@/components/cone-labs/lib/get-strict-context.tsx",
		code: getStrictContextCode,
	},
];

const demoComponent = (
	<Tabs defaultValue="account" className="w-full max-w-sm">
		<TabsList variant="default">
			<TabsTrigger value="account">Account</TabsTrigger>
			<TabsTrigger value="password">Password</TabsTrigger>
		</TabsList>
		<Card className="shadow-none! py-0">
			<TabsContents className="py-4">
				<TabsContent value="account" className="flex flex-col gap-6">
					<CardHeader>
						<CardTitle>Account</CardTitle>
						<CardDescription>
							Make changes to your account here. Click save when you&apos;re done.
						</CardDescription>
					</CardHeader>
					<CardContent className="grid gap-6">
						<div className="grid gap-3">
							<Label htmlFor="tabs-demo-name">Name</Label>
							<Input id="tabs-demo-name" defaultValue="Pedro Duarte" />
						</div>
					</CardContent>
					<CardFooter>
						<Button>Save changes</Button>
					</CardFooter>
				</TabsContent>
				<TabsContent value="password" className="flex flex-col gap-6">
					<CardHeader>
						<CardTitle>Password</CardTitle>
						<CardDescription>
							Change your password here. After saving, you&apos;ll be logged out.
						</CardDescription>
					</CardHeader>
					<CardContent className="grid gap-6">
						<div className="grid gap-3">
							<Label htmlFor="tabs-demo-current">Current password</Label>
							<Input id="tabs-demo-current" type="password" />
						</div>
						<div className="grid gap-3">
							<Label htmlFor="tabs-demo-new">New password</Label>
							<Input id="tabs-demo-new" type="password" />
						</div>
					</CardContent>
					<CardFooter>
						<Button>Save password</Button>
					</CardFooter>
				</TabsContent>
			</TabsContents>
		</Card>
	</Tabs>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Tabs",
		description:
			"A set of layered sections of content—known as tab panels—that are displayed one at a time.",
		href: "https://animate-ui.com/docs/components/base/tabs",
		hrefText: "animate-ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Tabs, TabsContent, TabsContents, TabsList, TabsTrigger } from "@/components/cone-labs/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/cone-labs/card";
import { Input } from "@/components/cone-labs/input";
import { Label } from "@/components/cone-labs/label";
import { Button } from "@/components/cone-labs/button";`,
		filename: "tabs.tsx",
	},
	installation: {
		componentName: "tabs",
		dependencies: "@base-ui/react motion",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
