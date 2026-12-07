"use client";
import { HelpCircle } from "lucide-react";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/guided-tour.json";
import componentCode from "@/registry/cone-labs/dist/guided-tour.tsx.txt";
import {
	GuidedTour,
	GuidedTourOverlay,
	GuidedTourProvider,
	GuidedTourStep,
	GuidedTourTrigger,
} from "@/registry/cone-labs/guided-tour";
import { Input } from "@/registry/cone-labs/input";
import { Label } from "@/registry/cone-labs/label";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles = [
	{
		path: "@/components/cone-labs/guided-tour.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<GuidedTourProvider>
		<GuidedTour>
			<GuidedTourOverlay />
			<div className="flex flex-col items-center gap-4 w-full max-w-md">
				<GuidedTourTrigger
					tourId="demo-tour"
					render={
						<Button>
							<HelpCircle className="me-2" />
							Start Demo Tour
						</Button>
					}
				/>

				<div className="w-full flex items-stretch justify-center gap-8">
					<GuidedTourStep
						tourId="demo-tour"
						step={1}
						heading="Welcome to the Tour"
						content={
							<p className="text-sm text-muted-foreground">
								This is the first step. Here you can see how the guided tour component works.
							</p>
						}
					>
						<div className="p-4 border rounded-lg bg-background space-y-2">
							<Label htmlFor="tour-name">Step 1: Name</Label>
							<Input id="tour-name" placeholder="Ada Lovelace" autoComplete="name" />
						</div>
					</GuidedTourStep>

					<GuidedTourStep
						tourId="demo-tour"
						step={2}
						heading="Second step"
						content={
							<p className="text-sm text-muted-foreground">
								This is the second element of the tour. You can continue navigating between steps.
							</p>
						}
					>
						<div className="p-4 border rounded-lg bg-background space-y-2">
							<Label>Step 2: Action button</Label>
							<Button className="w-full">Start action</Button>
						</div>
					</GuidedTourStep>

					<GuidedTourStep
						tourId="demo-tour"
						step={3}
						heading="Last step"
						content={
							<p className="text-sm text-muted-foreground">
								This is the last step of the tour. Press “Finish” to complete the tour.
							</p>
						}
					>
						<div className="p-4 border rounded-lg bg-background space-y-2">
							<Label>Step 3: Completion</Label>
							<Button variant="secondary" className="w-full">
								Complete
							</Button>
						</div>
					</GuidedTourStep>
				</div>
			</div>
		</GuidedTour>
	</GuidedTourProvider>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Guided Tour",
		description:
			"A component for creating interactive guided tours that walk users through your application step by step. Includes forward and backward navigation, dark overlay, and customizable content for each step.",
		href: "https://ui.shadcn.com/docs/components/popover",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { GuidedTour, GuidedTourOverlay, GuidedTourProvider, GuidedTourStep, GuidedTourTrigger } from "@/components/cone-labs/guided-tour";
import { Button } from "@/components/cone-labs/button";
import { Input } from "@/components/cone-labs/input";
import { Label } from "@/components/cone-labs/label";
import { HelpCircle } from "lucide-react";`,
		filename: "guided-tour.tsx",
	},
	installation: {
		componentName: "guided-tour",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
