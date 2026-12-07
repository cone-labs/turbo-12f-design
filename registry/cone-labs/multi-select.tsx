"use client";

import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import type { VariantProps } from "class-variance-authority";
import { Button, buttonVariants } from "@/registry/cone-labs/button";
import { cn } from "@/registry/cone-labs/lib/utils";

interface MultiSelectOptionState {
	value: string;
	checked: boolean;
}

interface MultiSelectItemRecord {
	label?: string;
	color?: string;
}

interface MultiSelectContextValue {
	/** Items seen so far, in render order. Items mount with the popup, so this fills on first open. */
	items: ReadonlyMap<string, MultiSelectItemRecord>;
	registerItem: (value: string, record: MultiSelectItemRecord) => void;
	value: ReadonlyArray<string>;
	setValue: (next: Array<string>, eventDetails?: SelectPrimitive.Root.ChangeEventDetails) => void;
}

const EMPTY_VALUE: ReadonlyArray<string> = [];

const MultiSelectContext = React.createContext<MultiSelectContextValue>({
	items: new Map(),
	registerItem: () => {},
	value: EMPTY_VALUE,
	setValue: () => {},
});

export type MultiSelectProps = Omit<
	SelectPrimitive.Root.Props<string, true>,
	"multiple" | "onValueChange"
> & {
	/** `eventDetails` is absent when the change comes from the "Select all" or "Clear" buttons. */
	onValueChange?: (
		value: Array<string>,
		eventDetails?: SelectPrimitive.Root.ChangeEventDetails,
	) => void;
	/** Called with every known option and whether it is selected. */
	onValuesChange?: (values: Array<MultiSelectOptionState>) => void;
};

function Select({
	value: valueProp = undefined,
	defaultValue = undefined,
	onValueChange = undefined,
	onValuesChange = undefined,
	itemToStringLabel = undefined,
	...props
}: MultiSelectProps) {
	const [items, setItems] = React.useState<ReadonlyMap<string, MultiSelectItemRecord>>(
		() => new Map(),
	);
	const [uncontrolledValue, setUncontrolledValue] = React.useState<ReadonlyArray<string>>(
		defaultValue ?? EMPTY_VALUE,
	);
	const isControlled = valueProp !== undefined;
	const value = isControlled ? (valueProp ?? EMPTY_VALUE) : uncontrolledValue;

	const registerItem = React.useCallback((itemValue: string, record: MultiSelectItemRecord) => {
		setItems((prev) => {
			const current = prev.get(itemValue);
			if (current && current.label === record.label && current.color === record.color) {
				return prev;
			}
			const next = new Map(prev);
			next.set(itemValue, record);
			return next;
		});
	}, []);

	const setValue = React.useCallback(
		(next: Array<string>, eventDetails?: SelectPrimitive.Root.ChangeEventDetails) => {
			if (!isControlled) {
				setUncontrolledValue(next);
			}
			onValueChange?.(next, eventDetails);
			if (onValuesChange) {
				const known = new Set([...items.keys(), ...next]);
				onValuesChange(
					Array.from(known, (itemValue) => ({
						value: itemValue,
						checked: next.includes(itemValue),
					})),
				);
			}
		},
		[isControlled, onValueChange, onValuesChange, items],
	);

	// The closed trigger reads selected labels as text, so resolve them from the registered items.
	const labelFor = React.useCallback(
		(itemValue: string) => items.get(itemValue)?.label ?? itemValue,
		[items],
	);

	const contextValue = React.useMemo(
		() => ({ items, registerItem, value, setValue }),
		[items, registerItem, value, setValue],
	);

	return (
		<MultiSelectContext.Provider value={contextValue}>
			<SelectPrimitive.Root
				data-slot="select"
				multiple
				value={value}
				onValueChange={(next, eventDetails) => setValue(next, eventDetails)}
				itemToStringLabel={itemToStringLabel ?? (props.items ? undefined : labelFor)}
				{...props}
			/>
		</MultiSelectContext.Provider>
	);
}

function SelectGroup(props: React.ComponentProps<typeof SelectPrimitive.Group>) {
	return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({
	className = "",
	...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.Value>, "className"> & {
	className?: string;
}) {
	return (
		<SelectPrimitive.Value
			data-slot="select-value"
			className={cn("min-w-0 truncate text-start", className)}
			{...props}
		/>
	);
}

function SelectTrigger({
	className = "",
	size = "default",
	children = null,
	variant = undefined,
	...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.Trigger>, "className"> & {
	className?: string;
	size?: "default" | "sm";
	variant?: VariantProps<typeof buttonVariants>["variant"];
}) {
	const { items, value } = React.useContext(MultiSelectContext);
	const selectedColors = value.map((itemValue) => ({
		value: itemValue,
		color: items.get(itemValue)?.color ?? "bg-muted",
	}));

	return (
		<SelectPrimitive.Trigger
			data-slot="select-trigger"
			data-size={size}
			className={cn(
				"border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit min-w-3xs items-center justify-between gap-2 rounded-lg border bg-transparent px-4 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
				buttonVariants({
					variant,
					size: "icon-lg",
					animation: "colors",
				}),
				className,
			)}
			{...props}
		>
			<span className="flex items-center gap-2 flex-1 min-w-0">
				{selectedColors.length > 0 && (
					<span aria-hidden="true" className="flex shrink-0 items-center -ms-1">
						{selectedColors.map((item, index) => (
							<span
								key={item.value}
								className={cn(
									"size-3 rounded-full border border-background -ms-1 first:ms-0",
									item.color,
								)}
								style={{ zIndex: selectedColors.length - index }}
							/>
						))}
					</span>
				)}
				{children}
			</span>
			{items.size > 0 && (
				<span className="text-xs text-muted-foreground ms-2 shrink-0 tabular-nums">
					{value.length}/{items.size}
				</span>
			)}
			<SelectPrimitive.Icon render={<ChevronDownIcon className="size-4 opacity-50 shrink-0" />} />
		</SelectPrimitive.Trigger>
	);
}

function SelectActions() {
	const { items, setValue } = React.useContext(MultiSelectContext);

	if (items.size === 0) {
		return null;
	}

	return (
		<div
			data-slot="select-actions"
			className="bg-popover sticky bottom-0 flex gap-1 border-t border-border p-1"
		>
			<Button
				type="button"
				variant="ghost"
				size="sm"
				className="flex-1"
				onClick={() => setValue(Array.from(items.keys()))}
			>
				Select all
			</Button>
			<Button
				type="button"
				variant="ghost"
				size="sm"
				className="flex-1"
				onClick={() => setValue([])}
			>
				Clear
			</Button>
		</div>
	);
}

function SelectContent({
	className = "",
	children = null,
	side = "bottom",
	...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.Popup>, "className"> &
	Pick<React.ComponentProps<typeof SelectPrimitive.Positioner>, "side"> & {
		className?: string;
	}) {
	return (
		<SelectPrimitive.Portal>
			<SelectPrimitive.Positioner side={side} sideOffset={4} className="isolate z-50">
				<SelectPrimitive.Popup
					data-slot="select-content"
					className={cn(
						"bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-97 data-open:zoom-in-97 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 duration-150 data-closed:duration-100 ease-out relative z-50 max-h-(--available-height) min-w-[max(8rem,var(--anchor-width))] max-w-(--available-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl border shadow-md",
						className,
					)}
					{...props}
				>
					<SelectScrollUpButton />
					<SelectPrimitive.List className="p-1">{children}</SelectPrimitive.List>
					<SelectScrollDownButton />
					<SelectActions />
				</SelectPrimitive.Popup>
			</SelectPrimitive.Positioner>
		</SelectPrimitive.Portal>
	);
}

function SelectLabel({
	className = "",
	...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.GroupLabel>, "className"> & {
	className?: string;
}) {
	return (
		<SelectPrimitive.GroupLabel
			data-slot="select-label"
			className={cn("text-muted-foreground p-1.5 text-xs", className)}
			{...props}
		/>
	);
}

function SelectItem({
	className = "",
	children = null,
	value,
	color = undefined,
	label = undefined,
	...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.Item>, "className" | "value"> & {
	className?: string;
	value: string;
	/** Background utility for the colour dot, such as `bg-success`. Decorative: the label carries the meaning. */
	color?: string;
}) {
	const { registerItem } = React.useContext(MultiSelectContext);
	const resolvedLabel = label ?? (typeof children === "string" ? children : undefined);

	React.useEffect(() => {
		registerItem(value, { label: resolvedLabel, color });
	}, [value, resolvedLabel, color, registerItem]);

	return (
		<SelectPrimitive.Item
			data-slot="select-item"
			data-focus-inset
			value={value}
			label={resolvedLabel}
			className={cn(
				"group/select-item focus:bg-accent focus:text-accent-foreground relative flex w-full min-h-8 cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
				className,
			)}
			{...props}
		>
			{/* The option's aria-selected carries the state; this box only draws it. */}
			<span
				aria-hidden="true"
				className="border-input dark:bg-input/30 group-data-selected/select-item:bg-primary group-data-selected/select-item:border-primary group-data-selected/select-item:text-primary-foreground flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors"
			>
				<SelectPrimitive.ItemIndicator>
					<CheckIcon className="size-3.5" />
				</SelectPrimitive.ItemIndicator>
			</span>
			<span
				aria-hidden="true"
				className={cn("size-3 shrink-0 rounded-full border border-background bg-muted", color)}
			/>
			<SelectPrimitive.ItemText className="min-w-0 flex-1 [overflow-wrap:anywhere]">
				{children}
			</SelectPrimitive.ItemText>
		</SelectPrimitive.Item>
	);
}

function SelectSeparator({
	className,
	...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.Separator>, "className"> & {
	className?: string;
}) {
	return (
		<SelectPrimitive.Separator
			data-slot="select-separator"
			className={cn("bg-border pointer-events-none -mx-1 my-1 h-px", className)}
			{...props}
		/>
	);
}

function SelectScrollUpButton({
	className,
	...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>, "className"> & {
	className?: string;
}) {
	return (
		<SelectPrimitive.ScrollUpArrow
			data-slot="select-scroll-up-button"
			className={cn("flex cursor-default items-center justify-center py-1", className)}
			{...props}
		>
			<ChevronUpIcon className="size-4" />
		</SelectPrimitive.ScrollUpArrow>
	);
}

function SelectScrollDownButton({
	className,
	...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>, "className"> & {
	className?: string;
}) {
	return (
		<SelectPrimitive.ScrollDownArrow
			data-slot="select-scroll-down-button"
			className={cn("flex cursor-default items-center justify-center py-1", className)}
			{...props}
		>
			<ChevronDownIcon className="size-4" />
		</SelectPrimitive.ScrollDownArrow>
	);
}

Select.displayName = "MultiSelect";
SelectContent.displayName = "MultiSelectContent";
SelectGroup.displayName = "MultiSelectGroup";
SelectItem.displayName = "MultiSelectItem";
SelectLabel.displayName = "MultiSelectLabel";
SelectScrollDownButton.displayName = "MultiSelectScrollDownButton";
SelectScrollUpButton.displayName = "MultiSelectScrollUpButton";
SelectSeparator.displayName = "MultiSelectSeparator";
SelectTrigger.displayName = "MultiSelectTrigger";
SelectValue.displayName = "MultiSelectValue";

export {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectScrollDownButton,
	SelectScrollUpButton,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
};
