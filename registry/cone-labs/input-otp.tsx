"use client";

import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";

import { cn } from "@/registry/cone-labs/lib/utils";
import { MinusIcon } from "lucide-react";

function InputOTP({
	className = "",
	containerClassName = "",
	...props
}: React.ComponentProps<typeof OTPInput> & {
	containerClassName?: string;
}) {
	return (
		<OTPInput
			data-slot="input-otp"
			containerClassName={cn(
				"cn-input-otp group/otp flex items-center has-disabled:opacity-50",
				containerClassName,
			)}
			spellCheck={false}
			className={cn("disabled:cursor-not-allowed", className)}
			{...props}
		/>
	);
}

function InputOTPGroup({ className = "", ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="input-otp-group"
			className={cn("rounded-md flex items-center", className)}
			{...props}
		/>
	);
}

function InputOTPSlot({
	index,
	className = "",
	...props
}: React.ComponentProps<"div"> & {
	index: number;
}) {
	const inputOTPContext = React.useContext(OTPInputContext);
	const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {
		char: undefined,
		hasFakeCaret: undefined,
		isActive: undefined,
	};

	return (
		<div
			data-slot="input-otp-slot"
			data-active={isActive}
			className={cn(
				// aria-invalid sits on the real <input> inside the container (FormControl puts it there), so slots read it through the group.
				"bg-input/20 dark:bg-input/30 border-input data-[active=true]:border-ring data-[active=true]:ring-ring/30 group-has-[input[aria-invalid=true]]/otp:border-destructive group-has-[input[aria-invalid=true]]/otp:data-[active=true]:ring-destructive/20 dark:group-has-[input[aria-invalid=true]]/otp:data-[active=true]:ring-destructive/40 size-7 border-y border-e text-xs/relaxed transition-[color,background-color,border-color,box-shadow] duration-150 outline-none first:rounded-s-md first:border-s last:rounded-e-md data-[active=true]:ring-[2px] relative flex items-center justify-center data-[active=true]:z-10 cursor-default",
				className,
			)}
			{...props}
		>
			{char}
			{hasFakeCaret && (
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
					<div className="animate-caret-blink duration-1000 bg-foreground h-4 w-px" />
				</div>
			)}
		</div>
	);
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="input-otp-separator"
			className="[&_svg:not([class*='size-'])]:size-4 flex items-center"
			role="separator"
			{...props}
		>
			<MinusIcon />
		</div>
	);
}

InputOTP.displayName = "InputOTP";
InputOTPGroup.displayName = "InputOTPGroup";
InputOTPSlot.displayName = "InputOTPSlot";
InputOTPSeparator.displayName = "InputOTPSeparator";

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
