"use client";

import type { ManualFile } from "@/components/installation-guide";
import { Card, CardContent } from "@/registry/cone-labs/card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/registry/cone-labs/carousel";
import generatedProps from "@/registry/cone-labs/dist/carousel.json";
import componentCode from "@/registry/cone-labs/dist/carousel.tsx.txt";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/carousel.tsx",
		code: componentCode,
	},
];

const slides = [1, 2, 3, 4, 5];

const demoComponent = (
	<Carousel aria-label="Featured slides" className="w-full max-w-xs">
		<CarouselContent>
			{slides.map((slide) => (
				<CarouselItem key={slide}>
					<div className="p-1">
						<Card>
							<CardContent className="flex aspect-square items-center justify-center p-6">
								<span className="text-4xl font-semibold">{slide}</span>
							</CardContent>
						</Card>
					</div>
				</CarouselItem>
			))}
		</CarouselContent>
		<CarouselPrevious />
		<CarouselNext />
	</Carousel>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Carousel",
		description: "A carousel with motion and swipe built using Embla.",
		href: "https://ui.shadcn.com/docs/components/carousel",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/cone-labs/carousel";
import { Card, CardContent } from "@/components/cone-labs/card";`,
		filename: "carousel.tsx",
	},
	installation: {
		componentName: "carousel",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
