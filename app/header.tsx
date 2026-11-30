"use client";
import { MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useTheme } from "next-themes";
import * as React from "react";
import { ThemeAnimationType, useModeAnimation } from "react-theme-switch-animation";
import type { NavLinkGroup } from "@/app/layout-content";
import { BrandMark, TURBO_MARK_PATH } from "@/components/brand-mark";
import { ForesightLink as Link } from "@/components/link";
import { useAutoWidth } from "@/hooks/use-auto-width";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/registry/optics/button";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuTrigger,
} from "@/registry/optics/context-menu";
import {
	Sheet,
	SheetClose,
	SheetHeader,
	SheetPopup,
	SheetTitle,
	SheetTrigger,
} from "@/registry/optics/sheet";
import { toast } from "@/registry/optics/sonner";
import { ThemeSwitcher, type ThemeSwitcherValue } from "@/registry/optics/theme-switcher";
import { CommandDialogComponent } from "./command-dialog";
import { ListItems } from "./sidebar";
import { useSidebarWidth } from "./sidebar-width-provider";

// design-check: allow the copied logo is a standalone SVG file, so it carries the exact brand colour
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" width="240" height="120" fill="none"><path fill="#FF96FF" d="${TURBO_MARK_PATH}"/></svg>`;

function isThemeSwitcherValue(value: string): value is ThemeSwitcherValue {
	return value === "system" || value === "light" || value === "dark";
}

export function Header({ links }: { links: NavLinkGroup[] }) {
	const [themeSwitch, setThemeSwitch] = React.useState<ThemeSwitcherValue>("dark");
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
	const [mounted, setMounted] = React.useState(false);
	const [sheetOpen, setSheetOpen] = React.useState(false);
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
			toggleSwitchTheme();
		}

		setTheme(newTheme);

		setTimeout(() => {
			localStorage.setItem("theme2", newTheme);
			notifyThemeChange();
		}, 200);
	};

	React.useEffect(() => {
		if (!mounted) {
			const storedTheme = localStorage.getItem("theme2") || "dark";
			setThemeSwitch(isThemeSwitcherValue(storedTheme) ? storedTheme : "dark");
			setMounted(true);
		}
	}, [mounted]);

	React.useEffect(() => {
		if (mounted && themeSwitch === "system") {
			if (theme !== "system") {
				setTheme("system");
			}
		}
	}, [mounted, themeSwitch, theme, setTheme]);

	React.useEffect(() => {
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
						<SheetHeader className="-ml-6.5">
							<SheetClose
								render={
									<Button
										variant="ghost"
										animation="none"
										size="lg"
										className="w-auto max-w-xs items-center justify-start px-6.5"
									>
										<XIcon className="!size-5.5" />
										<SheetTitle className="">Close</SheetTitle>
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
					<ContextMenuTrigger className="col-span-3 border-r hidden lg:block outline-none">
						<Link
							ref={desktopWidthRef}
							href="/"
							aria-label="turbo-12f design home"
							className="flex h-full w-full flex-row items-center justify-start gap-2.5 px-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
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
								navigator.clipboard.writeText(logoSvg);
								toast({
									toastId: "copy-logo-svg",
									type: "success",
									title: "Logo copied to clipboard",
								});
							}}
						>
							<BrandMark className="h-3.5 mr-0.5" fillClass="fill-foreground" title={null} />
							Copy Logo as SVG
						</ContextMenuItem>
					</ContextMenuContent>
				</ContextMenu>
			)}

			<div className="col-span-11 w-full flex items-center justify-between gap-4 px-4">
				<CommandDialogComponent className="hidden lg:block" links={links} />

				<div className="w-full h-full flex items-center justify-end gap-1.5">
					<Button variant="ghost" size="icon" animation="none">
						<Link
							href="https://github.com/cone-labs/turbo-12f-design"
							target="_blank"
							rel="noopener noreferrer"
						>
							<Image
								src="/images/GitHub_Invertocat_Dark.svg"
								alt="GitHub logo"
								className="size-4.5"
								width={100}
								height={100}
								unoptimized
							/>
						</Link>
					</Button>

					<ThemeSwitcher
						ref={(node) => {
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
