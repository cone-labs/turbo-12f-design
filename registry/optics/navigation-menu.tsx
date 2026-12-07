import type * as React from "react";
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "lucide-react";
import { buttonVariants } from "@/registry/optics/button";

function NavigationMenu<Value = unknown>({
	className = "",
	children = null,
	viewport: _viewport,
	...props
}: Omit<NavigationMenuPrimitive.Root.Props<Value>, "className"> & {
	className?: string;
	/** @deprecated No effect. Content always renders in the shared popup. */
	viewport?: boolean;
}) {
	return (
		<NavigationMenuPrimitive.Root
			data-slot="navigation-menu"
			className={cn(
				"max-w-max group/navigation-menu relative flex flex-1 items-center justify-center",
				className,
			)}
			{...props}
		>
			{children}
			<NavigationMenuPositioner />
		</NavigationMenuPrimitive.Root>
	);
}

function NavigationMenuList({
	className = "",
	...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitive.List>, "className"> & {
	className?: string;
}) {
	return (
		<NavigationMenuPrimitive.List
			data-slot="navigation-menu-list"
			className={cn("gap-0 group flex flex-1 list-none items-center justify-center", className)}
			{...props}
		/>
	);
}

function NavigationMenuItem({
	className = "",
	...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitive.Item>, "className"> & {
	className?: string;
}) {
	return (
		<NavigationMenuPrimitive.Item
			data-slot="navigation-menu-item"
			className={cn("relative", className)}
			{...props}
		/>
	);
}

const navigationMenuTriggerStyle = cva(
	"bg-background hover:bg-muted focus:bg-muted data-open:hover:bg-muted data-open:focus:bg-muted data-open:bg-muted/50 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted rounded-md px-2.5 py-1.5 text-xs/relaxed font-medium transition-colors disabled:opacity-50 group/navigation-menu-trigger inline-flex min-h-9 w-max items-center justify-center outline-none",
);

function NavigationMenuTrigger({
	className = "",
	children = null,
	...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>, "className"> & {
	className?: string;
}) {
	return (
		<NavigationMenuPrimitive.Trigger
			data-slot="navigation-menu-trigger"
			className={cn(
				navigationMenuTriggerStyle(),
				"group",
				buttonVariants({ variant: "ghost" }),
				className,
			)}
			{...props}
		>
			{children}{" "}
			<ChevronDownIcon
				className="relative top-[1px] ms-1 size-3 transition duration-250 motion-reduce:transition-none group-data-open/navigation-menu-trigger:rotate-180 group-data-popup-open/navigation-menu-trigger:rotate-180"
				aria-hidden="true"
			/>
		</NavigationMenuPrimitive.Trigger>
	);
}

function NavigationMenuContent({
	className = "",
	...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitive.Content>, "className"> & {
	className?: string;
}) {
	return (
		<NavigationMenuPrimitive.Content
			data-slot="navigation-menu-content"
			className={cn(
				"p-1.5 h-full w-auto **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
				className,
			)}
			{...props}
		/>
	);
}

function NavigationMenuPositioner({
	className = "",
	side = "bottom",
	sideOffset = 8,
	align = "start",
	alignOffset = 0,
	...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitive.Positioner>, "className"> & {
	className?: string;
}) {
	return (
		<NavigationMenuPrimitive.Portal>
			<NavigationMenuPrimitive.Positioner
				side={side}
				sideOffset={sideOffset}
				align={align}
				alignOffset={alignOffset}
				className={cn(
					"transition-[top,left,right,bottom] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 isolate z-50 h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] data-[instant]:transition-none",
					className,
				)}
				{...props}
			>
				<NavigationMenuPrimitive.Popup className="bg-popover text-popover-foreground ring-foreground/10 rounded-xl shadow ring-1 transition-[opacity,scale,width,height] duration-250 motion-reduce:transition-[opacity] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-[ending-style]:scale-97 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:scale-97 data-[starting-style]:opacity-0 xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin)">
					<NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
				</NavigationMenuPrimitive.Popup>
			</NavigationMenuPrimitive.Positioner>
		</NavigationMenuPrimitive.Portal>
	);
}

function NavigationMenuLink({
	className = "",
	...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitive.Link>, "className"> & {
	className?: string;
}) {
	return (
		<NavigationMenuPrimitive.Link
			data-slot="navigation-menu-link"
			className={cn(
				"data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted hover:bg-muted focus:bg-muted flex items-center gap-1.5 rounded-lg p-2 text-xs/relaxed transition-colors outline-none [&_svg:not([class*='size-'])]:size-4",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * @deprecated No effect; renders nothing. Base UI has no navigation menu indicator part, and nothing used it.
 */
function NavigationMenuIndicator(_props: { className?: string }) {
	return null;
}

NavigationMenu.displayName = "NavigationMenu";
NavigationMenuContent.displayName = "NavigationMenuContent";
NavigationMenuIndicator.displayName = "NavigationMenuIndicator";
NavigationMenuItem.displayName = "NavigationMenuItem";
NavigationMenuLink.displayName = "NavigationMenuLink";
NavigationMenuList.displayName = "NavigationMenuList";
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";
NavigationMenuPositioner.displayName = "NavigationMenuPositioner";

export {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuIndicator,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
	NavigationMenuPositioner,
};
