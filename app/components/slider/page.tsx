"use client";
import { useState } from "react";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/slider.json";
import componentCode from "@/registry/cone-labs/dist/slider.tsx.txt";
import { Label } from "@/registry/cone-labs/label";
import { Slider } from "@/registry/cone-labs/slider";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/slider.tsx",
		code: componentCode,
	},
];

function SliderDemo() {
	const [volume, setVolume] = useState(50);
	const [range, setRange] = useState<Array<number>>([25, 75]);

	return (
		<div className="w-full flex flex-col items-center gap-8">
			<div className="w-full max-w-md flex flex-col gap-2">
				<div className="flex items-center justify-between">
					<Label id="volume-label">Volume</Label>
					<span className="text-sm text-muted-foreground tabular-nums">{volume}</span>
				</div>
				<Slider
					aria-labelledby="volume-label"
					value={[volume]}
					onValueChange={(next) => setVolume(typeof next === "number" ? next : next[0])}
					max={100}
					step={1}
				/>
			</div>

			<div className="w-full max-w-md flex flex-col gap-2">
				<div className="flex items-center justify-between">
					<Label id="price-label">Price range</Label>
					<span className="text-sm text-muted-foreground tabular-nums">
						{range[0]}–{range[1]}
					</span>
				</div>
				<Slider
					aria-labelledby="price-label"
					getAriaLabel={(index) => (index === 0 ? "Minimum price" : "Maximum price")}
					value={range}
					onValueChange={(next) => setRange(typeof next === "number" ? [next] : [...next])}
					max={100}
					step={1}
				/>
			</div>
		</div>
	);
}

const demoComponent = <SliderDemo />;

const componentConfig: ComponentConfigData = {
	header: {
		title: "Slider",
		description: "An input where the user selects a value from within a given range.",
		href: "https://ui.shadcn.com/docs/components/slider",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Slider } from "@/components/cone-labs/slider";`,
		filename: "slider.tsx",
	},
	installation: {
		componentName: "slider",
		dependencies: "@base-ui/react",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
