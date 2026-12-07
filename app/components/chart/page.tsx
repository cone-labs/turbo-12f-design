"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import type { ManualFile } from "@/components/installation-guide";
import {
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
} from "@/registry/cone-labs/chart";
import type { ChartConfig } from "@/registry/cone-labs/chart";
import generatedProps from "@/registry/cone-labs/dist/chart.json";
import componentCode from "@/registry/cone-labs/dist/chart.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/chart.tsx",
		code: componentCode,
	},
];

interface ChartDataPoint {
	month: string;
	visitors: number;
	sales: number;
}

const data: Array<ChartDataPoint> = [
	{ month: "Jan", visitors: 1200, sales: 900 },
	{ month: "Feb", visitors: 1500, sales: 1100 },
	{ month: "Mar", visitors: 1800, sales: 1400 },
	{ month: "Apr", visitors: 1600, sales: 1200 },
	{ month: "May", visitors: 1900, sales: 1500 },
	{ month: "Jun", visitors: 2100, sales: 1700 },
];

const chartConfig = {
	visitors: {
		label: "Visitors",
		color: "var(--chart-2)",
	},
	sales: {
		label: "Sales",
		color: "var(--chart-3)",
	},
} satisfies ChartConfig;

const demoComponent = (
	<ChartContainer
		config={chartConfig}
		className="w-full max-w-4xl"
		aria-label="Visitors and sales, January to June"
		description="Visitors rose from 1,200 in January to 2,100 in June. Sales rose from 900 to 1,700 over the same months."
	>
		<LineChart data={data} margin={{ left: 8, right: 8 }}>
			<CartesianGrid strokeDasharray="4 4" vertical={false} />
			<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
			<YAxis tickLine={false} axisLine={false} tickMargin={6} allowDecimals={false} />
			<ChartTooltip content={<ChartTooltipContent />} />
			<ChartLegend content={<ChartLegendContent />} />
			<Line
				type="monotone"
				dataKey="visitors"
				stroke="var(--color-visitors)"
				strokeWidth={2.5}
				dot={false}
				activeDot={{ r: 5 }}
			/>
			<Line
				type="monotone"
				dataKey="sales"
				stroke="var(--color-sales)"
				strokeWidth={2.5}
				// A dashed stroke tells the series apart by shape, not hue alone; the legend swatch follows.
				strokeDasharray="6 4"
				legendType="plainline"
				dot={false}
				activeDot={{ r: 5 }}
			/>
		</LineChart>
	</ChartContainer>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Chart",
		description: "Composable chart container built on Recharts with theming helpers.",
		href: "https://ui.shadcn.com",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/cone-labs/chart";
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts";

const data = [
	{ month: "Jan", visitors: 1200, sales: 900 },
	{ month: "Feb", visitors: 1500, sales: 1100 },
	{ month: "Mar", visitors: 1800, sales: 1400 },
	{ month: "Apr", visitors: 1600, sales: 1200 },
	{ month: "May", visitors: 1900, sales: 1500 },
	{ month: "Jun", visitors: 2100, sales: 1700 },
];

const chartConfig = {
	visitors: {
		label: "Visitors",
		color: "var(--chart-2)",
	},
	sales: {
		label: "Sales",
		color: "var(--chart-3)",
	},
};`,
		filename: "chart.tsx",
	},
	installation: {
		componentName: "chart",
		dependencies: "recharts",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
