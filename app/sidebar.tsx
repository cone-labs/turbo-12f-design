"use client";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import type { NavLinkGroup } from "@/app/layout-content";
import { ForesightLink as Link } from "@/components/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/registry/cone-labs/badge";
import { Button } from "@/registry/cone-labs/button";
import { ScrollArea } from "@/registry/cone-labs/scroll-area";
import { SheetClose } from "@/registry/cone-labs/sheet";

export interface SidebarProps {
	links: Array<NavLinkGroup>;
	maxHeight?: number;
	width?: string;
}

export function Sidebar({ links, maxHeight = 0, width = "17.5rem" }: SidebarProps) {
	const scrollHeight =
		maxHeight > 0 ? `min(${maxHeight}px, calc(100dvh - 4rem))` : "calc(100dvh - 4rem)";

	return (
		<div
			className="hidden lg:block col-span-3 border-e h-full fixed top-16 max-h-[calc(100dvh-4rem)]"
			style={{ width }}
		>
			<ListItems links={links} scrollHeight={scrollHeight} />
		</div>
	);
}

export interface ListItemsProps {
	links: Array<NavLinkGroup>;
	scrollHeight?: string;
	sidebarMaxHeight?: string;
	isMobile?: boolean | null;
	onLinkClick?: () => void;
}

export function ListItems({ links, scrollHeight, isMobile, onLinkClick }: ListItemsProps) {
	const pathname = usePathname();
	const scrollAreaRef = useRef<HTMLDivElement | null>(null);
	const itemRefs = useRef<Record<string, HTMLElement | null>>({});

	const scrollToActiveItem = useCallback(() => {
		const activeItemRef = itemRefs.current[pathname];
		if (!activeItemRef || !scrollAreaRef.current) {
			return;
		}

		const scrollElement =
			scrollAreaRef.current.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]') ||
			scrollAreaRef.current;

		if (!scrollElement) {
			return;
		}

		const activeElementRect = activeItemRef.getBoundingClientRect();
		const scrollElementRect = scrollElement.getBoundingClientRect();

		const scrollTop =
			activeElementRect.top -
			scrollElementRect.top +
			scrollElement.scrollTop -
			scrollElementRect.height / 2 +
			activeElementRect.height / 2;

		scrollElement.scrollTo({
			top: Math.max(0, scrollTop),
		});
	}, [pathname]);

	useEffect(() => {
		let timeoutId: ReturnType<typeof setTimeout> | undefined;
		const rafId = requestAnimationFrame(() => {
			timeoutId = setTimeout(scrollToActiveItem, 50);
		});
		return () => {
			cancelAnimationFrame(rafId);
			if (timeoutId) {
				clearTimeout(timeoutId);
			}
		};
	}, [pathname, scrollToActiveItem]);

	return (
		<ScrollArea
			ref={scrollAreaRef}
			className="w-full"
			style={scrollHeight ? { height: scrollHeight } : undefined}
			maskColor="from-background"
		>
			<nav
				aria-label="Documentation"
				className="w-full h-full flex flex-col gap-10 py-8 lg:p-4 max-w-xs lg:max-w-none"
			>
				{links.map((group) => (
					<div key={group.name} className={cn("flex flex-col gap-2")}>
						{group.name && (
							<h2 className="font-semibold px-2 text-base lg:text-sm">{group.name}</h2>
						)}
						{group.items.map((item) => {
							const itemButton = (
								<Button
									key={item.name}
									ref={(el: HTMLElement | null) => {
										if (el) {
											itemRefs.current[item.href] = el;
										}
									}}
									size="lg"
									variant="ghost"
									nativeButton={false}
									className="group w-full text-sm lg:text-xs pe-2 justify-between font-medium data-[active=true]:bg-sidebar-accent/80 data-[active=true]:lg:bg-sidebar-accent text-foreground lg:text-muted-foreground data-[active=true]:text-foreground transition-transform relative data-[active=true]:before:absolute data-[active=true]:before:inset-y-2 data-[active=true]:before:inset-s-0 data-[active=true]:before:w-0.5 data-[active=true]:before:rounded-full data-[active=true]:before:bg-sidebar-primary"
									aria-disabled={item.disabled || undefined}
									data-active={item.href === pathname}
									render={
										<Link
											href={item.href}
											aria-current={item.href === pathname ? "page" : undefined}
											rel="noopener noreferrer"
											target={item.href.includes("https://") ? "_blank" : "_self"}
											aria-disabled={item.disabled || undefined}
											onClick={(e) => {
												if (item.disabled) {
													e.preventDefault();
												} else if (isMobile && onLinkClick) {
													onLinkClick();
												}
											}}
										>
											<div className="flex flex-row items-center justify-start gap-2">
												{item.name}
												{item.href.includes("https://") && <ArrowUpRight className="-ms-1" />}
											</div>
											{item.disabled && (
												<Badge
													variant="outline"
													className="squircle-none group-hover:bg-muted group-hover:border-muted-foreground/25 transition-none!"
												>
													Soon
												</Badge>
											)}
											{item.logo && (
												<Image
													src={item.logo}
													alt=""
													className={cn("size-4 me-0.5", item.logoDark && "dark:hidden")}
													width={16}
													height={16}
												/>
											)}
											{item.logoDark && (
												<Image
													src={item.logoDark}
													alt=""
													className="size-4 me-0.5 hidden dark:block"
													width={16}
													height={16}
												/>
											)}
										</Link>
									}
								/>
							);

							return isMobile ? (
								<SheetClose key={item.name} nativeButton={false} render={itemButton} />
							) : (
								itemButton
							);
						})}
					</div>
				))}
			</nav>
		</ScrollArea>
	);
}
