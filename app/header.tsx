"use client";
import { MenuIcon, XIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ThemeAnimationType, useModeAnimation } from "react-theme-switch-animation";
import type { NavLinkGroup } from "@/app/layout-content";
import { BrandMark, TURBO_MARK_PATH } from "@/components/brand-mark";
import { ForesightLink as Link } from "@/components/link";
import { useAutoWidth } from "@/hooks/use-auto-width";
import { useHydrated } from "@/registry/cone-labs/hooks/use-hydrated";
import { useStoredThemeSwitch } from "@/hooks/use-stored-theme";
import { useIsMobile } from "@/registry/cone-labs/hooks/use-mobile";
import { Button } from "@/registry/cone-labs/button";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuTrigger,
} from "@/registry/cone-labs/context-menu";
import {
	Sheet,
	SheetClose,
	SheetHeader,
	SheetPopup,
	SheetTitle,
	SheetTrigger,
} from "@/registry/cone-labs/sheet";
import { toast } from "@/registry/cone-labs/sonner";
import { MotionPauseToggle } from "@/registry/cone-labs/motion-pause";
import { ThemeSwitcher } from "@/registry/cone-labs/theme-switcher";
import type { ThemeSwitcherValue } from "@/registry/cone-labs/theme-switcher";
import { CommandDialogComponent } from "./command-dialog";
import { ListItems } from "./sidebar";
import { useSidebarWidth } from "./sidebar-width-provider";

// design-check: allow the copied logo is a standalone SVG file, so it carries the exact brand colour
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" width="240" height="120" fill="none"><path fill="#FF96FF" d="${TURBO_MARK_PATH}"/></svg>`;

export function Header({ links }: { links: Array<NavLinkGroup> }) {
	const [themeSwitch, setThemeSwitch] = useStoredThemeSwitch("system");
	const { theme, setTheme, resolvedTheme, systemTheme } = useTheme();
	const checkTheme = () => {
		let currentTheme = resolvedTheme;

		if (currentTheme === "system") {
			currentTheme = systemTheme;
		}
		return currentTheme !== "light";
	};
	const isCurrentlyDark = checkTheme();
	const { ref, toggleSwitchTheme } = useModeAnimation({
		animationType: ThemeAnimationType.BLUR_CIRCLE,
		isDarkMode: isCurrentlyDark,
		onDarkModeChange: () => {},
	});
	const mounted = useHydrated();
	const [sheetOpen, setSheetOpen] = useState(false);
	const isMobile = useIsMobile();
	const { setSidebarWidth } = useSidebarWidth();
	const { ref: mobileWidthRef, width: mobileWidth } = useAutoWidth<HTMLButtonElement>([isMobile], {
		includeParentBox: true,
	});
	const { ref: desktopWidthRef, width: desktopWidth } = useAutoWidth<HTMLAnchorElement>(
		[isMobile],
		{ includeParentBox: true },
	);

	const handleSetTheme = (newTheme: ThemeSwitcherValue) => {
		setThemeSwitch(newTheme);

		const notifyThemeChange = () => {
			if (typeof window !== "undefined") {
				window.dispatchEvent(new Event("theme2-change"));
				document.cookie = `theme-preference=${newTheme}; path=/; max-age=31536000`;
			}
		};

		const willBeDark = newTheme === "system" ? systemTheme === "dark" : newTheme === "dark";

		if (isCurrentlyDark !== willBeDark) {
			void toggleSwitchTheme();
		}

		setTheme(newTheme);

		setTimeout(() => {
			localStorage.setItem("theme2", newTheme);
			notifyThemeChange();
		}, 200);
	};

	useEffect(() => {
		if (mounted && themeSwitch === "system") {
			if (theme !== "system") {
				setTheme("system");
			}
		}
	}, [mounted, themeSwitch, theme, setTheme]);

	useEffect(() => {
		const activeWidth = isMobile ? mobileWidth : desktopWidth;
		if (activeWidth > 0) {
			setSidebarWidth(activeWidth);
		}
	}, [desktopWidth, isMobile, mobileWidth, setSidebarWidth]);

	return (
		<header className="w-full h-16 grid grid-cols-14">
			{isMobile ? (
				<Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
					<SheetTrigger
						render={
							<Button
								ref={mobileWidthRef}
								variant="ghost"
								size="lg"
								animation="none"
								className="col-span-3 w-full h-full flex lg:hidden items-center justify-start gap-2"
							>
								<MenuIcon />
								Menu
							</Button>
						}
					/>
					<SheetPopup
						side="left"
						variant="full"
						showCloseButton={false}
						className="py-3 !max-w-none w-full h-full border-none rounded-none shadow-none"
					>
						<SheetHeader className="-ms-6.5">
							<SheetTitle className="sr-only">Site navigation</SheetTitle>
							<SheetClose
								render={
									<Button
										variant="ghost"
										animation="none"
										size="lg"
										className="w-auto max-w-xs items-center justify-start px-6.5"
									>
										<XIcon className="!size-5.5" />
										Close
									</Button>
								}
							/>
						</SheetHeader>
						<ListItems
							links={links}
							sidebarMaxHeight="100%"
							isMobile={isMobile}
							onLinkClick={() => setSheetOpen(false)}
						/>
					</SheetPopup>
				</Sheet>
			) : (
				<ContextMenu>
					<ContextMenuTrigger className="col-span-3 border-e hidden lg:block outline-none">
						<Link
							ref={desktopWidthRef}
							href="/"
							aria-label="turbo-12f design home"
							className="flex h-full w-full flex-row items-center justify-start gap-2 px-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
						>
							<BrandMark className="h-5" title={null} />
							<span className="select-none truncate text-[1.05rem] font-semibold tracking-tight">
								turbo-12f design
							</span>
						</Link>
					</ContextMenuTrigger>
					<ContextMenuContent className="w-42">
						<ContextMenuItem
							className="px-2!"
							onClick={() => {
								navigator.clipboard.writeText(logoSvg).then(
									() =>
										toast({
											toastId: "copy-logo-svg",
											type: "success",
											title: "Logo copied",
										}),
									() =>
										toast({
											toastId: "copy-logo-svg",
											type: "error",
											title: "Unable to copy the logo. Check clipboard permission and try again.",
										}),
								);
							}}
						>
							<BrandMark className="h-3.5 me-0.5" fillClass="fill-foreground" title={null} />
							Copy logo as SVG
						</ContextMenuItem>
					</ContextMenuContent>
				</ContextMenu>
			)}

			<div className="col-span-11 w-full flex items-center justify-between gap-4 px-4">
				<CommandDialogComponent className="hidden lg:flex" links={links} />

				<div className="w-full h-full flex items-center justify-end gap-1.5">
					<Button
						variant="ghost"
						size="icon"
						animation="none"
						nativeButton={false}
						render={
							<Link
								href="https://github.com/cone-labs/turbo-12f-design"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="turbo-12f design on GitHub (opens in a new tab)"
							>
								<svg viewBox="0 0 97.6 96" className="size-4.5" fill="currentColor" aria-hidden>
									<path
										d="M48.9,0C21.8,0,0,22,0,49.2C0,71,14,89.4,33.4,95.9c2.4,0.5,3.3-1.1,3.3-2.4c0-1.1-0.1-5.1-0.1-9.1
	c-13.6,2.9-16.4-5.9-16.4-5.9c-2.2-5.7-5.4-7.2-5.4-7.2c-4.4-3,0.3-3,0.3-3c4.9,0.3,7.5,5.1,7.5,5.1c4.4,7.5,11.4,5.4,14.2,4.1
	c0.4-3.2,1.7-5.4,3.1-6.6c-10.8-1.1-22.2-5.4-22.2-24.3c0-5.4,1.9-9.8,5-13.2c-0.5-1.2-2.2-6.3,0.5-13c0,0,4.1-1.3,13.4,5.1
	c3.9-1.1,8.1-1.6,12.2-1.6s8.3,0.6,12.2,1.6c9.3-6.4,13.4-5.1,13.4-5.1c2.7,6.8,1,11.8,0.5,13c3.2,3.4,5,7.8,5,13.2
	c0,18.9-11.4,23.1-22.3,24.3c1.8,1.5,3.3,4.5,3.3,9.1c0,6.6-0.1,11.9-0.1,13.5c0,1.3,0.9,2.9,3.3,2.4C83.6,89.4,97.6,71,97.6,49.2
	C97.7,22,75.8,0,48.9,0z"
									/>
								</svg>
							</Link>
						}
					/>

					<MotionPauseToggle size="lg" />

					<ThemeSwitcher
						ref={(node) => {
							// The animation library only reads getBoundingClientRect, but types its ref as a button.
							// oxlint-disable-next-line typescript/no-unsafe-type-assertion, quality/no-chained-type-assertions
							ref.current = node as unknown as HTMLButtonElement | null;
						}}
						defaultValue={themeSwitch}
						onChange={handleSetTheme}
						value={themeSwitch}
					/>
				</div>
			</div>
		</header>
	);
}
