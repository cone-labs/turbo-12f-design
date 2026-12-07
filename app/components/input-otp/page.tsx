"use client";
import type { ManualFile } from "@/components/installation-guide";
import generatedProps from "@/registry/cone-labs/dist/input-otp.json";
import componentCode from "@/registry/cone-labs/dist/input-otp.tsx.txt";
import { Label } from "@/registry/cone-labs/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/registry/cone-labs/input-otp";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/input-otp.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="flex flex-col items-center gap-2">
		<Label htmlFor="otp">Verification code</Label>
		<InputOTP id="otp" maxLength={6}>
			<InputOTPGroup>
				<InputOTPSlot index={0} />
				<InputOTPSlot index={1} />
				<InputOTPSlot index={2} />
				<InputOTPSlot index={3} />
				<InputOTPSlot index={4} />
				<InputOTPSlot index={5} />
			</InputOTPGroup>
		</InputOTP>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Input OTP",
		description: "Accessible one-time password component with copy paste functionality.",
		href: "https://ui.shadcn.com/docs/components/input-otp",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		imports: `import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/cone-labs/input-otp";`,
		filename: "input-otp.tsx",
	},
	installation: {
		componentName: "input-otp",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
