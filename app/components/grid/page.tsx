"use client";
import componentCode from "@/registry/cone-labs/dist/grid.tsx.txt";
import { GridContainer, GridItem, GridRow } from "@/registry/cone-labs/grid";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles = [
	{
		path: "@/components/cone-labs/grid.tsx",
		code: componentCode,
	},
];

const propsData = [
	{
		component: "<GridContainer />",
		props: [
			{
				name: "className",
				type: "string",
				description: "Additional CSS classes to apply to the grid container.",
			},
			{
				name: "cols",
				type: "number (default: 12)",
				description: "Number of columns in the grid.",
			},
			{
				name: "rows",
				type: "number (default: 1)",
				description: "Number of rows in the grid.",
			},
			{
				name: "gap",
				type: "number (default: 0)",
				description: "Gap between grid items in pixels.",
			},
			{
				name: "border",
				type: "boolean (default: true)",
				description: "Whether to show borders between grid items.",
			},
		],
	},
	{
		component: "<GridRow />",
		props: [
			{
				name: "className",
				type: "string",
				description: "Additional CSS classes to apply to the grid row.",
			},
			{
				name: "span",
				type: "number (default: 0, uses cols if 0)",
				description: "Number of columns this row spans.",
			},
			{
				name: "gap",
				type: "number (default: 0)",
				description: "Gap between items in this row in pixels.",
			},
			{
				name: "overrideStyles",
				type: "boolean (default: false)",
				description:
					"When true, disables the default grid styles so you can fully control layout via className and style.",
			},
			{
				name: "borderTop",
				type: "boolean (default: true)",
				description: "Whether to show top border.",
			},
			{
				name: "borderBottom",
				type: "boolean (default: true)",
				description: "Whether to show bottom border.",
			},
		],
	},
	{
		component: "<GridItem />",
		props: [
			{
				name: "className",
				type: "string",
				description: "Additional CSS classes to apply to the grid item.",
			},
			{
				name: "span",
				type: "number (default: 1)",
				description: "Number of columns this item spans.",
			},
			{
				name: "borderStart",
				type: "boolean (default: true)",
				description: "Whether to show the inline-start border (left in LTR, right in RTL).",
			},
			{
				name: "borderEnd",
				type: "boolean (default: true)",
				description: "Whether to show the inline-end border (right in LTR, left in RTL).",
			},
			{
				name: "borderLeft",
				type: "boolean",
				description: "Deprecated. Use borderStart.",
			},
			{
				name: "borderRight",
				type: "boolean",
				description: "Deprecated. Use borderEnd.",
			},
			{
				name: "borderTop",
				type: "boolean (default: false)",
				description: "Whether to show top border.",
			},
			{
				name: "borderBottom",
				type: "boolean (default: false)",
				description: "Whether to show bottom border.",
			},
			{
				name: "decorationTopLeft",
				type: "boolean (default: false)",
				description: "Whether to show top-left decoration.",
			},
			{
				name: "decorationTopRight",
				type: "boolean (default: false)",
				description: "Whether to show top-right decoration.",
			},
			{
				name: "decorationBottomLeft",
				type: "boolean (default: false)",
				description: "Whether to show bottom-left decoration.",
			},
			{
				name: "decorationBottomRight",
				type: "boolean (default: false)",
				description: "Whether to show bottom-right decoration.",
			},
		],
	},
];

const demoComponent = (
	<GridContainer cols={12} rows={3} border className="w-full max-w-2xl">
		<GridRow className="rounded-t-xl">
			<GridItem decorationTopLeft span={4} className="aspect-square" />
			<GridItem span={4} className="aspect-square" />
			<GridItem span={4} className="aspect-square" />
		</GridRow>
		<GridRow>
			<GridItem span={4} className="aspect-square" />
			<GridItem span={4} className="aspect-square" />
			<GridItem span={4} className="aspect-square" />
		</GridRow>
		<GridRow>
			<GridItem span={4} className="aspect-square" />
			<GridItem span={4} className="aspect-square" />
			<GridItem decorationBottomRight span={4} className="aspect-square" />
		</GridRow>
	</GridContainer>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Grid",
		description: "A flexible grid system for building complex layouts with rows and columns.",
		href: undefined,
		hrefText: undefined,
	},
	content: {
		children: demoComponent,
		imports: `import { GridContainer, GridItem, GridRow } from "@/components/cone-labs/grid";`,
		filename: "grid.tsx",
	},
	installation: {
		componentName: "grid",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: propsData,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
