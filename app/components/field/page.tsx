"use client";
import generatedProps from "@/registry/cone-labs/dist/field.json";
import componentCode from "@/registry/cone-labs/dist/field.tsx.txt";
import {
	Field,
	FieldControl,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "@/registry/cone-labs/field";
import { Input } from "@/registry/cone-labs/input";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles = [
	{
		path: "@/components/cone-labs/field.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="w-full max-w-md">
		<FieldGroup>
			<FieldSet>
				<FieldLegend>Payment method</FieldLegend>
				<FieldDescription>All transactions are secure and encrypted</FieldDescription>
				<FieldGroup>
					<Field>
						<FieldLabel htmlFor="demo-card-name">Name on card</FieldLabel>
						<FieldControl>
							<Input
								id="demo-card-name"
								placeholder="Ada Lovelace"
								autoComplete="cc-name"
								variant="raised"
								required
							/>
						</FieldControl>
					</Field>
					<Field>
						<FieldLabel htmlFor="demo-card-number">Card number</FieldLabel>
						<FieldControl>
							<Input
								id="demo-card-number"
								autoComplete="cc-number"
								inputMode="numeric"
								placeholder="1234 5678 9012 3456"
								variant="raised"
								required
							/>
						</FieldControl>
						<FieldDescription>Enter your 16-digit card number</FieldDescription>
					</Field>
				</FieldGroup>
			</FieldSet>
		</FieldGroup>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Field",
		description: "Composable form field components for building accessible forms.",
		href: "https://ui.shadcn.com/docs/components/field",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Field, FieldControl, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/cone-labs/field";
import { Input } from "@/components/cone-labs/input";`,
		filename: "field.tsx",
	},
	installation: {
		componentName: "field",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
