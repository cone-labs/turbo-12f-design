"use client";

import * as React from "react";
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react";

import { cn } from "@/registry/cone-labs/lib/utils";
import { Badge } from "@/registry/cone-labs/badge";
import type { BadgeProps } from "@/registry/cone-labs/badge";
import { Button } from "@/registry/cone-labs/button";
import type { ButtonProps } from "@/registry/cone-labs/button";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/registry/cone-labs/collapsible";

export type FileTreeStatus = "added" | "modified" | "deleted";

interface FileTreeContextValue {
	selectedPath: string | undefined;
	selectPath: (path: string) => void;
}

const FileTreeContext = React.createContext<FileTreeContextValue>({
	selectedPath: undefined,
	selectPath: () => {},
});

const FileTreePathContext = React.createContext<string>("");

// Badges sit on an opaque card fill: status text on a tint or on the accent row background drops
// below 4.5:1 in light mode, on card it stays above.
const statusMeta: Record<FileTreeStatus, { code: string; label: string; className: string }> = {
	added: {
		code: "A",
		label: "Added",
		className: "border-success/30 bg-card text-success dark:bg-card",
	},
	modified: {
		code: "M",
		label: "Modified",
		className: "border-warning/30 bg-card text-warning dark:bg-card",
	},
	deleted: {
		code: "D",
		label: "Deleted",
		className: "border-destructive/30 bg-card text-destructive dark:bg-card",
	},
};

export interface FileTreeStatusBadgeProps extends Omit<BadgeProps, "variant"> {
	status: FileTreeStatus;
	variant?: BadgeProps["variant"];
}

function FileTreeStatusBadge({
	status,
	variant = "outline",
	className = "",
	children,
	...props
}: FileTreeStatusBadgeProps) {
	const meta = statusMeta[status];

	return (
		<Badge
			data-slot="file-tree-status-badge"
			data-status={status}
			variant={variant}
			className={cn(
				"ms-auto h-4 shrink-0 px-1.5 font-mono text-xs leading-none",
				meta.className,
				className,
			)}
			{...props}
		>
			{children ?? (
				<>
					<span aria-hidden="true">{meta.code}</span>
					<span className="sr-only">{meta.label}</span>
				</>
			)}
		</Badge>
	);
}

export interface FileTreeProps extends Omit<React.ComponentProps<"div">, "onSelect"> {
	selectedPath?: string;
	defaultSelectedPath?: string;
	onSelectPath?: (path: string) => void;
}

function FileTree({
	selectedPath,
	defaultSelectedPath,
	onSelectPath,
	className = "",
	children,
	...props
}: FileTreeProps) {
	const [uncontrolledSelectedPath, setUncontrolledSelectedPath] = React.useState<
		string | undefined
	>(defaultSelectedPath);
	const isControlled = selectedPath !== undefined;
	const resolvedSelectedPath = isControlled ? selectedPath : uncontrolledSelectedPath;

	const selectPath = React.useCallback(
		(path: string) => {
			if (!isControlled) {
				setUncontrolledSelectedPath(path);
			}
			onSelectPath?.(path);
		},
		[isControlled, onSelectPath],
	);

	return (
		<FileTreeContext.Provider value={{ selectedPath: resolvedSelectedPath, selectPath }}>
			<div
				data-slot="file-tree"
				className={cn(
					"flex w-full min-w-0 flex-col rounded-lg border bg-card p-1.5 text-sm text-card-foreground",
					className,
				)}
				{...props}
			>
				{/* Nested disclosure lists: folder triggers expose aria-expanded, files aria-current.
				    role="tree" would promise treeitems and arrow-key navigation this doesn't implement. */}
				<ul className="flex min-w-0 flex-col gap-0.5">{children}</ul>
			</div>
		</FileTreeContext.Provider>
	);
}

export interface FileTreeFolderProps extends Omit<
	React.ComponentProps<typeof Collapsible>,
	"className" | "open" | "onOpenChange"
> {
	name: string;
	path?: string;
	defaultOpen?: boolean;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	status?: FileTreeStatus;
	icon?: React.ReactNode;
	className?: string;
}

function FileTreeFolder({
	name,
	path,
	defaultOpen = false,
	open,
	onOpenChange,
	status,
	icon,
	disabled = false,
	className = "",
	children,
	...props
}: FileTreeFolderProps) {
	const parentPath = React.useContext(FileTreePathContext);
	const resolvedPath = path ?? (parentPath ? `${parentPath}/${name}` : name);

	const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
	const isControlled = open !== undefined;
	const resolvedOpen = isControlled ? open : uncontrolledOpen;

	const handleOpenChange: NonNullable<React.ComponentProps<typeof Collapsible>["onOpenChange"]> = (
		nextOpen,
		eventDetails,
	) => {
		if (!isControlled && !eventDetails.isCanceled) {
			setUncontrolledOpen(nextOpen);
		}
		onOpenChange?.(nextOpen);
	};

	return (
		<FileTreePathContext.Provider value={resolvedPath}>
			<Collapsible
				data-slot="file-tree-folder"
				render={<li />}
				open={resolvedOpen}
				defaultOpen={defaultOpen}
				onOpenChange={handleOpenChange}
				disabled={disabled}
				className={cn("flex w-full min-w-0 flex-col", className)}
				{...props}
			>
				<CollapsibleTrigger
					render={
						<Button
							type="button"
							variant="ghost"
							size="sm"
							className="h-auto min-h-7 w-full justify-start gap-1.5 px-2 py-1 text-start font-normal whitespace-normal text-foreground aria-expanded:bg-transparent aria-expanded:ring-0 aria-expanded:hover:bg-accent dark:aria-expanded:hover:bg-accent"
						/>
					}
				>
					<ChevronRightIcon
						className={cn(
							"size-3.5 shrink-0 text-muted-foreground transition-transform",
							resolvedOpen ? "rotate-90" : "rtl:rotate-180",
						)}
					/>
					{icon ??
						(resolvedOpen ? (
							<FolderOpenIcon className="size-3.5 shrink-0 text-muted-foreground" />
						) : (
							<FolderIcon className="size-3.5 shrink-0 text-muted-foreground" />
						))}
					<span
						className={cn(
							"min-w-0 wrap-anywhere",
							status === "deleted" && "text-muted-foreground line-through",
						)}
					>
						{name}
					</span>
					{status !== undefined && <FileTreeStatusBadge status={status} />}
				</CollapsibleTrigger>
				<CollapsibleContent>
					<ul className="ms-3 flex flex-col gap-0.5 border-s border-border/60 ps-2 pt-0.5">
						{children}
					</ul>
				</CollapsibleContent>
			</Collapsible>
		</FileTreePathContext.Provider>
	);
}

export interface FileTreeFileProps extends Omit<ButtonProps, "name" | "onSelect"> {
	name: string;
	path?: string;
	status?: FileTreeStatus;
	icon?: React.ReactNode;
	onSelect?: (path: string) => void;
}

function FileTreeFile({
	name,
	path,
	status,
	icon,
	onSelect,
	onClick,
	variant = "ghost",
	size = "sm",
	className = "",
	...props
}: FileTreeFileProps) {
	const { selectedPath, selectPath } = React.useContext(FileTreeContext);
	const parentPath = React.useContext(FileTreePathContext);
	const resolvedPath = path ?? (parentPath ? `${parentPath}/${name}` : name);
	const isSelected = selectedPath === resolvedPath;

	const handleClick: NonNullable<ButtonProps["onClick"]> = (event) => {
		onClick?.(event);
		if (!event.defaultPrevented) {
			selectPath(resolvedPath);
			onSelect?.(resolvedPath);
		}
	};

	return (
		<li className="min-w-0">
			<Button
				data-slot="file-tree-file"
				data-selected={isSelected ? "true" : undefined}
				type="button"
				variant={variant}
				size={size}
				aria-current={isSelected ? "true" : undefined}
				onClick={handleClick}
				className={cn(
					"h-auto min-h-7 w-full justify-start gap-1.5 px-2 py-1 ps-6 text-start font-normal whitespace-normal text-foreground",
					isSelected && "bg-accent text-accent-foreground hover:bg-accent",
					className,
				)}
				{...props}
			>
				{icon ?? <FileIcon className="size-3.5 shrink-0 text-muted-foreground" />}
				<span
					className={cn(
						"min-w-0 wrap-anywhere",
						status === "deleted" && "text-muted-foreground line-through",
					)}
				>
					{name}
				</span>
				{status !== undefined && <FileTreeStatusBadge status={status} />}
			</Button>
		</li>
	);
}

FileTree.displayName = "FileTree";
FileTreeFolder.displayName = "FileTreeFolder";
FileTreeFile.displayName = "FileTreeFile";
FileTreeStatusBadge.displayName = "FileTreeStatusBadge";

export { FileTree, FileTreeFolder, FileTreeFile, FileTreeStatusBadge };
