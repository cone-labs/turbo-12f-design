"use client";

import * as React from "react";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import type {
	ToastManager,
	ToastManagerPromiseOptions,
	ToastManagerUpdateOptions,
	UseToastManagerReturnValue,
} from "@base-ui/react/toast";
import { AlertCircleIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";

import { cn } from "@/registry/cone-labs/lib/utils";
import { Button } from "@/registry/cone-labs/button";
import { Spinner } from "@/registry/cone-labs/spinner";

// Base UI dismisses every toast after 5s by default. Errors and toasts with an action stay
// until dismissed (WCAG 2.2.1), matching sonner.tsx. An explicit `timeout` still wins.
function withPersistence<T extends ToastManagerUpdateOptions<object>>(options: T): T {
	if (options.timeout !== undefined) {
		return options;
	}
	return options.type === "error" || options.actionProps ? { ...options, timeout: 0 } : options;
}

function resolvePromiseOption<Arg, Data extends object>(
	option:
		| string
		| ToastManagerUpdateOptions<Data>
		| ((arg: Arg) => string | ToastManagerUpdateOptions<Data>),
	arg: Arg,
): ToastManagerUpdateOptions<Data> {
	const resolved = typeof option === "function" ? option(arg) : option;
	return typeof resolved === "string" ? { description: resolved } : resolved;
}

type ToastMethods<Data extends object = any> = Pick<
	ToastManager<Data>,
	"add" | "update" | "promise"
>;

function persistentMethods<Data extends object = any>(
	manager: ToastMethods<Data>,
): ToastMethods<Data> {
	return {
		add: (options) => manager.add(withPersistence(options)),
		update: <T extends Data = Data>(
			id: string,
			updates: Parameters<ToastManager<T>["update"]>[1],
		) =>
			manager.update<T>(
				id,
				typeof updates === "function"
					? (prevToast) => withPersistence(updates(prevToast))
					: withPersistence(updates),
			),
		promise: <Value, T extends Data = Data>(
			promiseValue: Promise<Value>,
			options: ToastManagerPromiseOptions<Value, T>,
		) =>
			manager.promise<Value, T>(promiseValue, {
				...options,
				success: (result: Value) => withPersistence(resolvePromiseOption(options.success, result)),
				error: (error: unknown) =>
					withPersistence({ ...resolvePromiseOption(options.error, error), type: "error" }),
			}),
	};
}

/** Creates a toast manager whose error and action toasts persist until dismissed. */
function createToastManager<Data extends object = any>(): ToastManager<Data> {
	const manager = ToastPrimitive.createToastManager<Data>();
	return { ...manager, ...persistentMethods(manager) };
}

/** Same as Base UI's `useToastManager`, with error and action toasts persisting until dismissed. */
function useToastManager<Data extends object = any>(): UseToastManagerReturnValue<Data> {
	const manager = ToastPrimitive.useToastManager<Data>();
	return React.useMemo(() => ({ ...manager, ...persistentMethods(manager) }), [manager]);
}

const toast = createToastManager();

function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
	return <ToastPrimitive.Provider {...props} />;
}

function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
	return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />;
}

function ToastViewport({
	className,
	...props
}: Omit<ToastPrimitive.Viewport.Props, "className"> & {
	className?: string;
}) {
	return (
		<ToastPrimitive.Viewport
			data-slot="toast-viewport"
			className={cn(
				"pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:inset-e-4 sm:inset-s-auto sm:mx-0 sm:w-full",
				className,
			)}
			{...props}
		/>
	);
}

function Toast({
	className,
	...props
}: Omit<ToastPrimitive.Root.Props, "className"> & {
	className?: string;
}) {
	return (
		<ToastPrimitive.Root
			data-slot="toast"
			className={cn(
				// select-none stays: the toast is a swipe-to-dismiss surface.
				"group/toast pointer-events-auto absolute inset-e-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom rounded-2xl border bg-popover text-popover-foreground shadow-lg outline-none select-none focus-visible:border-ring",
				"[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]",
				"h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] motion-safe:[transition:transform_var(--motion-spatial-default-duration)_var(--motion-spatial-default),opacity_var(--motion-effects-default-duration)_var(--motion-effects-default),height_var(--motion-spatial-fast-duration)_var(--motion-spatial-fast)] motion-reduce:[transition:opacity_var(--motion-effects-default-duration)_var(--motion-effects-default)]",
				"after:absolute after:top-full after:inset-s-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
				"data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
				// Enter and exit slide only when motion is allowed; under reduced motion they fade in place.
				"data-limited:opacity-0 motion-safe:data-starting-style:[transform:translateY(150%)] motion-reduce:data-starting-style:opacity-0 motion-reduce:data-ending-style:opacity-0",
				"motion-safe:[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
				"motion-safe:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
				"motion-safe:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
				"motion-safe:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
				"motion-safe:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
				"motion-safe:data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
				"motion-safe:data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
				"motion-safe:data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
				"motion-safe:data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
				className,
			)}
			{...props}
		/>
	);
}

function ToastContent({
	className,
	...props
}: Omit<ToastPrimitive.Content.Props, "className"> & {
	className?: string;
}) {
	return (
		<ToastPrimitive.Content
			data-slot="toast-content"
			className={cn(
				"flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity spring-effects-default data-behind:opacity-0 data-expanded:opacity-100",
				className,
			)}
			{...props}
		/>
	);
}

function ToastTitle({
	className,
	...props
}: Omit<ToastPrimitive.Title.Props, "className"> & {
	className?: string;
}) {
	return (
		<ToastPrimitive.Title
			data-slot="toast-title"
			className={cn("text-sm font-medium", className)}
			{...props}
		/>
	);
}

function ToastDescription({
	className,
	...props
}: Omit<ToastPrimitive.Description.Props, "className"> & {
	className?: string;
}) {
	return (
		<ToastPrimitive.Description
			data-slot="toast-description"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	);
}

function ToastAction({
	className,
	render = <Button variant="outline" size="sm" />,
	...props
}: Omit<ToastPrimitive.Action.Props, "className"> & {
	className?: string;
}) {
	return (
		<ToastPrimitive.Action
			data-slot="toast-action"
			render={render}
			className={cn("shrink-0", className)}
			{...props}
		/>
	);
}

function ToastClose({
	className,
	children,
	render = <Button variant="ghost" size="icon-sm" />,
	...props
}: Omit<ToastPrimitive.Close.Props, "className"> & {
	className?: string;
}) {
	return (
		<ToastPrimitive.Close
			data-slot="toast-close"
			aria-label="Dismiss notification"
			render={render}
			className={cn(
				"relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground",
				className,
			)}
			{...props}
		>
			{children ?? <XIcon aria-hidden="true" />}
		</ToastPrimitive.Close>
	);
}

function ToastIcon({ type }: { type: string | undefined }) {
	let icon: React.ReactNode = null;

	switch (type) {
		case "success":
			icon = <CircleCheckIcon aria-hidden="true" />;
			break;
		case "info":
			icon = <InfoIcon aria-hidden="true" />;
			break;
		case "warning":
			icon = <TriangleAlertIcon aria-hidden="true" />;
			break;
		case "error":
			icon = <AlertCircleIcon className="text-destructive" aria-hidden="true" />;
			break;
		case "loading":
			icon = <Spinner size="size-4" aria-hidden="true" />;
			break;
		default:
			break;
	}

	if (!icon) {
		return null;
	}

	return (
		<span
			data-slot="toast-icon"
			className="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
		>
			{icon}
		</span>
	);
}

function ToastList() {
	const { toasts } = ToastPrimitive.useToastManager();

	return toasts.map((toastItem) => (
		<Toast key={toastItem.id} toast={toastItem}>
			<ToastContent>
				<ToastIcon type={toastItem.type} />
				<div className="flex min-w-0 flex-1 flex-col gap-1">
					<ToastTitle />
					<ToastDescription />
				</div>
				<ToastAction />
				<ToastClose />
			</ToastContent>
		</Toast>
	));
}

function Toaster({ children, toastManager = toast, ...props }: ToastPrimitive.Provider.Props) {
	return (
		<ToastProvider toastManager={toastManager} {...props}>
			{children}
			<ToastPortal>
				<ToastViewport>
					<ToastList />
				</ToastViewport>
			</ToastPortal>
		</ToastProvider>
	);
}

Toaster.displayName = "Toaster";
Toast.displayName = "Toast";
ToastAction.displayName = "ToastAction";
ToastClose.displayName = "ToastClose";
ToastContent.displayName = "ToastContent";
ToastDescription.displayName = "ToastDescription";
ToastPortal.displayName = "ToastPortal";
ToastProvider.displayName = "ToastProvider";
ToastTitle.displayName = "ToastTitle";
ToastViewport.displayName = "ToastViewport";

export {
	Toaster,
	Toast,
	ToastAction,
	ToastClose,
	ToastContent,
	ToastDescription,
	ToastPortal,
	ToastProvider,
	ToastTitle,
	ToastViewport,
	createToastManager,
	toast,
	useToastManager,
};
