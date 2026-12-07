"use client";
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from "lucide-react";
import type { ComponentProps } from "react";
import type { ManualFile } from "@/components/installation-guide";
import { ForesightLink as Link } from "@/components/link";
import generatedProps from "@/registry/cone-labs/dist/navigation-menu.json";
import componentCode from "@/registry/cone-labs/dist/navigation-menu.tsx.txt";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@/registry/cone-labs/navigation-menu";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/navigation-menu.tsx",
		code: componentCode,
	},
];

interface ListItemProps extends ComponentProps<"li"> {
	title: string;
	href: string;
}

function ListItem({ title, children, href, ...props }: ListItemProps) {
	return (
		<li {...props}>
			<NavigationMenuLink
				render={
					<Link
						href={href}
						className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
					>
						<div className="text-sm leading-none font-medium">{title}</div>
						<p className="text-muted-foreground text-sm leading-snug text-pretty">{children}</p>
					</Link>
				}
			/>
		</li>
	);
}

const components: Array<{ title: string; href: string; description: string }> = [
	{
		title: "Alert Dialog",
		href: "/docs/primitives/alert-dialog",
		description:
			"A modal dialog that interrupts the user with important content and expects a response.",
	},
	{
		title: "Hover Card",
		href: "/docs/primitives/hover-card",
		description: "For sighted users to preview content available behind a link.",
	},
	{
		title: "Progress",
		href: "/docs/primitives/progress",
		description:
			"Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
	},
	{
		title: "Scroll-area",
		href: "/docs/primitives/scroll-area",
		description:
			"Adds a styled scrollbar to overflowing content without changing native scrolling.",
	},
	{
		title: "Tabs",
		href: "/docs/primitives/tabs",
		description:
			"A set of layered sections of content—known as tab panels—that are displayed one at a time.",
	},
	{
		title: "Tooltip",
		href: "/docs/primitives/tooltip",
		description:
			"A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
	},
];

export default function Page() {
	const demoComponent = (
		<NavigationMenu>
			<NavigationMenuList className="flex-wrap">
				<NavigationMenuItem>
					<NavigationMenuTrigger>Home</NavigationMenuTrigger>
					<NavigationMenuContent>
						<ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
							<li className="row-span-3">
								<NavigationMenuLink
									render={
										<Link
											href="/"
											className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-gradient-to-b p-4 no-underline outline-none transition-shadow spring-effects-fast select-none focus:shadow-md md:p-6"
										>
											<div className="mb-2 text-lg font-medium sm:mt-4">shadcn/ui</div>
											<p className="text-muted-foreground text-sm leading-tight">
												Beautifully designed components built with Tailwind CSS.
											</p>
										</Link>
									}
								/>
							</li>
							<ListItem href="/docs" title="Introduction">
								Re-usable components built using Base UI and Tailwind CSS.
							</ListItem>
							<ListItem href="/docs/installation" title="Installation">
								How to install dependencies and structure your app.
							</ListItem>
							<ListItem href="/docs/primitives/typography" title="Typography">
								Styles for headings, paragraphs, lists and more.
							</ListItem>
						</ul>
					</NavigationMenuContent>
				</NavigationMenuItem>
				<NavigationMenuItem>
					<NavigationMenuTrigger>Components</NavigationMenuTrigger>
					<NavigationMenuContent>
						<ul className="grid gap-2 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
							{components.map((component) => (
								<ListItem key={component.title} title={component.title} href={component.href}>
									{component.description}
								</ListItem>
							))}
						</ul>
					</NavigationMenuContent>
				</NavigationMenuItem>
				<NavigationMenuItem className="hidden md:block">
					<NavigationMenuTrigger>List</NavigationMenuTrigger>
					<NavigationMenuContent>
						<ul className="grid w-[300px] gap-4">
							<li>
								<NavigationMenuLink
									render={
										<Link href="#">
											<div className="font-medium">Components</div>
											<div className="text-muted-foreground">
												Browse all components in the library.
											</div>
										</Link>
									}
								/>
								<NavigationMenuLink
									render={
										<Link href="#">
											<div className="font-medium">Documentation</div>
											<div className="text-muted-foreground">Learn how to use the library.</div>
										</Link>
									}
								/>
								<NavigationMenuLink
									render={
										<Link href="#">
											<div className="font-medium">Blog</div>
											<div className="text-muted-foreground">Read our latest blog posts.</div>
										</Link>
									}
								/>
							</li>
						</ul>
					</NavigationMenuContent>
				</NavigationMenuItem>
				<NavigationMenuItem className="hidden md:block">
					<NavigationMenuTrigger>Simple</NavigationMenuTrigger>
					<NavigationMenuContent>
						<ul className="grid w-[200px] gap-4">
							<li>
								<NavigationMenuLink render={<Link href="#">Components</Link>} />
								<NavigationMenuLink render={<Link href="#">Documentation</Link>} />
								<NavigationMenuLink render={<Link href="#">Blocks</Link>} />
							</li>
						</ul>
					</NavigationMenuContent>
				</NavigationMenuItem>
				<NavigationMenuItem className="hidden md:block">
					<NavigationMenuTrigger>With icon</NavigationMenuTrigger>
					<NavigationMenuContent>
						<ul className="grid w-[200px] gap-4">
							<li>
								<NavigationMenuLink
									render={
										<Link href="#" className="flex items-center gap-2">
											<CircleHelpIcon />
											Backlog
										</Link>
									}
								/>
								<NavigationMenuLink
									render={
										<Link href="#" className="flex items-center gap-2">
											<CircleIcon />
											To Do
										</Link>
									}
								/>
								<NavigationMenuLink
									render={
										<Link href="#" className="flex items-center gap-2">
											<CircleCheckIcon />
											Done
										</Link>
									}
								/>
							</li>
						</ul>
					</NavigationMenuContent>
				</NavigationMenuItem>
			</NavigationMenuList>
		</NavigationMenu>
	);

	const componentConfig: ComponentConfigData = {
		header: {
			title: "Navigation Menu",
			description: "A collection of links for navigating websites.",
			href: "https://ui.shadcn.com/docs/components/navigation-menu",
			hrefText: "shadcn/ui",
		},
		content: {
			children: demoComponent,
			imports: `import type { ComponentProps } from "react";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/cone-labs/navigation-menu";
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from "lucide-react";
import Link from "next/link";

function ListItem({ title, children, href, ...props }: ComponentProps<"li"> & { title: string; href: string }) {
	return (
		<li {...props}>
			<NavigationMenuLink
				render={
					<Link
						href={href}
						className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
					>
						<div className="text-sm leading-none font-medium">{title}</div>
						<p className="text-muted-foreground text-sm leading-snug text-pretty">
							{children}
						</p>
					</Link>
				}
			/>
		</li>
	);
}`,
			filename: "navigation-menu.tsx",
		},
		installation: {
			componentName: "navigation-menu",
			dependencies: "",
			manualFiles: componentFiles,
		},
		props: generatedProps,
	};

	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
