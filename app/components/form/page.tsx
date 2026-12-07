"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/registry/optics/button";
import generatedProps from "@/registry/optics/dist/form.json";
import componentCode from "@/registry/optics/dist/form.tsx.txt";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/registry/optics/form";
import { Input } from "@/registry/optics/input";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

interface FormValues {
	username: string;
}

const componentFiles = [
	{
		path: "@/components/optics/form.tsx",
		code: componentCode,
	},
];

export default function Page() {
	const [submitted, setSubmitted] = useState<string | null>(null);
	const form = useForm<FormValues>({
		defaultValues: {
			username: "",
		},
	});

	function onSubmit(data: FormValues) {
		setSubmitted(data.username);
	}

	const demoComponent = (
		<Form {...form}>
			<form
				onSubmit={(event) => void form.handleSubmit(onSubmit)(event)}
				className="space-y-8 w-full max-w-md"
			>
				<FormField
					control={form.control}
					name="username"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Username</FormLabel>
							<FormControl>
								<Input placeholder="John Doe" variant="raised" {...field} />
							</FormControl>
							<FormDescription>This is your public display name.</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
				<Button type="submit" variant="default">
					Submit
				</Button>
				<p role="status" className="text-sm text-muted-foreground">
					{submitted === null ? null : `Submitted “${submitted}”`}
				</p>
			</form>
		</Form>
	);

	const componentConfig: ComponentConfigData = {
		header: {
			title: "Form",
			description: "Building forms with React Hook Form and Zod.",
			href: "https://ui.shadcn.com/docs/components/form",
			hrefText: "shadcn/ui",
		},
		content: {
			children: demoComponent,
			imports: `import { useForm } from "react-hook-form";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/optics/form";
import { Input } from "@/components/optics/input";
import { Button } from "@/components/optics/button";

interface FormValues {
	username: string;
}

const form = useForm<FormValues>({
	defaultValues: {
		username: "",
	},
});

function onSubmit(data: FormValues) {
	// Send \`data\` to your server.
}`,
			filename: "form.tsx",
		},
		installation: {
			componentName: "form",
			dependencies: "react-hook-form zod @hookform/resolvers",
			manualFiles: componentFiles,
		},
		props: generatedProps,
	};

	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
