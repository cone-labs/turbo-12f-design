"use client";

import { Bot, CircleDashed, FileText, Folder, LayoutGrid, SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import type { ComponentType } from "react";
import type { NavLinkGroup } from "@/app/layout-content";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/cone-labs/button";
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/registry/cone-labs/command";
import { DialogFooter } from "@/registry/cone-labs/dialog";
import { Kbd } from "@/registry/cone-labs/kbd";

export interface CommandDialogComponentProps {
	links: Array<NavLinkGroup>;
	/** Applied to the full-width search trigger shown from `lg` up. */
	className?: string;
}

const groupIcons: Record<string, ComponentType> = {
	"AI elements": Bot,
	Collections: Folder,
	Blocks: LayoutGrid,
	Components: CircleDashed,
};

const subscribeNoop = () => () => {};
const isApplePlatform = () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);

export function CommandDialogComponent({ links, className }: CommandDialogComponentProps) {
	const [open, setOpen] = useState(false);
	const router = useRouter();
	// ⌘ on Apple platforms, Ctrl elsewhere; the hotkey itself already maps `cmd` to both.
	const isApple = useSyncExternalStore(subscribeNoop, isApplePlatform, () => true);

	return (
		<>
			<Button
				className={cn(
					"text-muted-foreground text-xs justify-between pe-1.5 gap-2",
					open && "!scale-[0.97] !ring-[3px] !ring-ring/25",
					className,
				)}
				variant="raised"
				size="lg"
				onClick={() => setOpen(true)}
			>
				<span className="items-center text-xs pe-2">Search the site…</span>{" "}
				<Kbd useHotkey hotkey="cmd+J" onHotkeyPress={() => setOpen(true)} variant="legacy">
					{isApple ? "⌘J" : "Ctrl J"}
				</Kbd>
			</Button>
			<Button
				variant="ghost"
				size="icon"
				className="lg:hidden"
				aria-label="Search the site"
				onClick={() => setOpen(true)}
			>
				<SearchIcon />
			</Button>
			<CommandDialog open={open} onOpenChange={setOpen} className="w-full">
				<CommandInput placeholder="Search the site…" />
				<CommandList className="bg-background py-2">
					<CommandEmpty>No pages match. Try a component or foundation name.</CommandEmpty>
					{links.map((link) => {
						const Icon = groupIcons[link.name] ?? FileText;
						return (
							<CommandGroup key={link.name || "more"} heading={link.name || "More"}>
								{link.items.map(
									(item) =>
										!item.disabled && (
											<CommandItem
												key={item.name}
												className="cursor-pointer"
												onSelect={() => {
													setOpen(false);
													router.push(item.href);
												}}
											>
												<Icon />
												<span>{item.name}</span>
											</CommandItem>
										),
								)}
							</CommandGroup>
						);
					})}
				</CommandList>
				<DialogFooter className="bg-background flex items-center justify-between! border-t p-2! sm:mx-0">
					<p className="flex items-center gap-1.5 text-xs text-muted-foreground">
						<Kbd>↑</Kbd>
						<Kbd>↓</Kbd> Navigate
					</p>
					<p className="flex items-center gap-1.5 text-xs text-muted-foreground">
						Go to page <Kbd>↵ Enter</Kbd>
					</p>
				</DialogFooter>
			</CommandDialog>
		</>
	);
}
