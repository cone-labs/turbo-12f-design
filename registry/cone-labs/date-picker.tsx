"use client";

import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import { format } from "date-fns";
import type { Locale } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/registry/cone-labs/lib/utils";
import { Button } from "@/registry/cone-labs/button";
import type { buttonVariants } from "@/registry/cone-labs/button";
import { Calendar } from "@/registry/cone-labs/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/cone-labs/popover";

type DatePickerProps = Omit<
	React.ComponentProps<typeof Button>,
	"variant" | "className" | "children"
> & {
	date?: Date | null;
	onDateChange?: (date: Date | undefined) => void;
	placeholder?: string;
	variant?: NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
	className?: string;
	/** date-fns locale for the button text and the calendar. Defaults to en-US, matching the calendar. */
	locale?: Locale;
};

function DatePicker({
	date = null,
	onDateChange = () => {},
	placeholder = "Pick a date",
	variant = "outline",
	className = "",
	locale = undefined,
	...props
}: DatePickerProps) {
	return (
		<Popover>
			<PopoverTrigger
				render={
					<Button
						variant={variant || "outline"}
						className={cn(
							"w-[240px] justify-start text-start font-normal",
							!date && "text-muted-foreground",
							className,
						)}
						{...props}
					>
						<CalendarIcon />
						{date ? format(date, "PPP", { locale }) : <span>{placeholder}</span>}
					</Button>
				}
			/>
			<PopoverContent className="w-auto p-0" align="start">
				<Calendar
					mode="single"
					selected={date ?? undefined}
					onSelect={onDateChange}
					locale={locale}
					autoFocus
				/>
			</PopoverContent>
		</Popover>
	);
}

DatePicker.displayName = "DatePicker";

export { DatePicker };
