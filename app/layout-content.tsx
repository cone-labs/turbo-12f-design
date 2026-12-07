"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { useElementHeight } from "@/hooks/use-element-height";
import { Footer } from "./footer";
import { Sidebar } from "./sidebar";
import { useSidebarWidth } from "./sidebar-width-provider";

export interface NavLinkItem {
	name: string;
	href: string;
	disabled?: boolean;
	logo?: string;
	logoDark?: string;
}

export interface NavLinkGroup {
	name: string;
	items: Array<NavLinkItem>;
}

export const links: Array<NavLinkGroup> = [
	{
		name: "Start",
		items: [
			{ name: "Introduction", href: "/" },
			{ name: "Installation", href: "/installation" },
		],
	},
	{
		name: "Foundations",
		items: [
			{ name: "Colour", href: "/foundations/colour" },
			{ name: "Typography", href: "/foundations/typography" },
			{ name: "Spacing and radius", href: "/foundations/spacing" },
			{ name: "Motion", href: "/foundations/motion" },
			{ name: "Racing cues", href: "/foundations/racing" },
			{ name: "Iconography", href: "/foundations/iconography" },
			{ name: "Web platform", href: "/foundations/web-platform" },
		],
	},
	{
		name: "Patterns",
		items: [
			{ name: "Page widths", href: "/patterns/page-widths" },
			{ name: "Page and tile layout", href: "/patterns/page-layout" },
			{ name: "Simple and detailed", href: "/patterns/simple-detailed" },
			{ name: "Information design", href: "/patterns/information-design" },
			{ name: "Action next to info", href: "/patterns/action-next-to-info" },
			{ name: "Urgent first", href: "/patterns/urgent-first" },
			{ name: "Empty states", href: "/patterns/empty-states" },
			{ name: "Sidebar drill-in", href: "/patterns/sidebar-drill-in" },
			{ name: "Conversation layout", href: "/patterns/conversation-layout" },
			{ name: "Mock UI templates", href: "/patterns/mock-ui-templates" },
		],
	},
	{
		name: "Brand",
		items: [
			{ name: "Assets", href: "/brand" },
			{ name: "Naming and usage", href: "/brand/usage" },
			{ name: "Footer wordmark", href: "/brand/footer-wordmark" },
		],
	},
	{
		name: "Resources",
		items: [
			{ name: "SEO and metadata", href: "/resources/seo-metadata" },
			{ name: "Performance", href: "/resources/performance" },
			{ name: "Accessibility", href: "/resources/accessibility" },
			{ name: "Animations", href: "/resources/animations" },
			{ name: "Security", href: "/resources/security" },
		],
	},
	{
		name: "Collections",
		items: [{ name: "Cursor rules and MCPs", href: "/collections/cursor-rules" }],
	},
	{
		name: "Blocks",
		items: [
			{
				name: "Overview",
				href: "/blocks",
			},
			{
				name: "Error block",
				href: "/blocks/error-block",
			},
			{
				name: "Finished block",
				href: "/blocks/finished-block",
			},
		],
	},
	{
		name: "AI elements",
		items: [
			{
				name: "Overview",
				href: "/ai-elements",
			},
			{
				name: "Chain of thought",
				href: "/ai-elements/chain-of-thought",
			},
			{
				name: "Chat",
				href: "/ai-elements/chat",
			},
			{
				name: "Checkpoint",
				href: "/ai-elements/checkpoint",
			},
			{
				name: "Confirmation",
				href: "/ai-elements/confirmation",
			},
			{
				name: "Context",
				href: "/ai-elements/context",
			},
			{
				name: "File tree",
				href: "/ai-elements/file-tree",
			},
			{
				name: "Inline citation",
				href: "/ai-elements/inline-citation",
			},
			{
				name: "Message",
				href: "/ai-elements/message",
			},
			{
				name: "Model selector",
				href: "/ai-elements/model-selector",
			},
			{
				name: "Plan",
				href: "/ai-elements/plan",
			},
			{
				name: "Prompt input",
				href: "/ai-elements/prompt-input",
			},
			{
				name: "Queue",
				href: "/ai-elements/queue",
			},
			{
				name: "Reasoning",
				href: "/ai-elements/reasoning",
			},
			{
				name: "Sources",
				href: "/ai-elements/sources",
			},
			{
				name: "Stack trace",
				href: "/ai-elements/stack-trace",
			},
			{
				name: "Subagent",
				href: "/ai-elements/subagent",
			},
			{
				name: "Suggestion",
				href: "/ai-elements/suggestion",
			},
			{
				name: "Task",
				href: "/ai-elements/task",
			},
			{
				name: "Terminal",
				href: "/ai-elements/terminal",
			},
			{
				name: "Test results",
				href: "/ai-elements/test-results",
			},
			{
				name: "Tool",
				href: "/ai-elements/tool",
			},
		],
	},
	{
		name: "Components",
		items: [
			{
				name: "Accordion",
				href: "/components/accordion",
			},
			{
				name: "Alert",
				href: "/components/alert",
			},
			{
				name: "Alert dialog",
				href: "/components/alert-dialog",
			},
			{
				name: "Aspect ratio",
				href: "/components/aspect-ratio",
			},
			{
				name: "Attachment",
				href: "/components/attachment",
			},
			{
				name: "Avatar",
				href: "/components/avatar",
			},
			{
				name: "Badge",
				href: "/components/badge",
			},
			{
				name: "Breadcrumb",
				href: "/components/breadcrumb",
			},
			{
				name: "Bubble",
				href: "/components/bubble",
			},
			{
				name: "Button",
				href: "/components/button",
			},
			{
				name: "Button group",
				href: "/components/button-group",
			},
			{
				name: "Calendar",
				href: "/components/calendar",
			},
			{
				name: "Card",
				href: "/components/card",
			},
			{
				name: "Carousel",
				href: "/components/carousel",
			},
			{
				name: "Chart",
				href: "/components/chart",
			},
			{
				name: "Checkbox",
				href: "/components/checkbox",
			},
			{
				name: "Code block",
				href: "/components/code-block",
			},
			{
				name: "Code snippet",
				href: "/components/code-snippet",
			},
			{
				name: "Collapsible",
				href: "/components/collapsible",
			},
			{
				name: "Combobox",
				href: "/components/combobox",
			},
			{
				name: "Command",
				href: "/components/command",
			},
			{
				name: "Context menu",
				href: "/components/context-menu",
			},
			{
				name: "Data table",
				href: "/components/data-table",
			},
			{
				name: "Date picker",
				href: "/components/date-picker",
			},
			{
				name: "Dialog",
				href: "/components/dialog",
			},
			{
				name: "Direction",
				href: "/components/direction",
			},
			{
				name: "Drawer",
				href: "/components/drawer",
			},
			{
				name: "Dropdown menu",
				href: "/components/dropdown-menu",
			},
			{
				name: "Empty",
				href: "/components/empty",
			},
			{
				name: "Field",
				href: "/components/field",
			},
			{
				name: "Form",
				href: "/components/form",
			},
			{
				name: "Grid",
				href: "/components/grid",
			},
			{
				name: "Guided tour",
				href: "/components/guided-tour",
			},
			{
				name: "Hover card",
				href: "/components/hover-card",
			},
			{
				name: "Input",
				href: "/components/input",
			},
			{
				name: "Input group",
				href: "/components/input-group",
			},
			{
				name: "Input OTP",
				href: "/components/input-otp",
			},
			{
				name: "Item",
				href: "/components/item",
			},
			{
				name: "Kbd",
				href: "/components/kbd",
			},
			{
				name: "Label",
				href: "/components/label",
			},
			{
				name: "Marker",
				href: "/components/marker",
			},
			{
				name: "Menubar",
				href: "/components/menubar",
			},
			{
				name: "Message",
				href: "/components/message",
			},
			{
				name: "Message scroller",
				href: "/components/message-scroller",
			},
			{
				name: "Multi select",
				href: "/components/multi-select",
			},
			{
				name: "Native select",
				href: "/components/native-select",
			},
			{
				name: "Navigation menu",
				href: "/components/navigation-menu",
			},
			{
				name: "Pagination",
				href: "/components/pagination",
			},
			{
				name: "Popover",
				href: "/components/popover",
			},
			{
				name: "Progress",
				href: "/components/progress",
			},
			{
				name: "Questionnaire",
				href: "/components/questionnaire",
			},
			{
				name: "Radio group",
				href: "/components/radio-group",
			},
			{
				name: "Resizable",
				href: "/components/resizable",
			},
			{
				name: "Scroll area",
				href: "/components/scroll-area",
			},
			{
				name: "Select",
				href: "/components/select",
			},
			{
				name: "Separator",
				href: "/components/separator",
			},
			{
				name: "Sheet",
				href: "/components/sheet",
			},
			{
				name: "Show more",
				href: "/components/show-more",
			},
			{
				name: "Sidebar",
				href: "/components/sidebar",
			},
			{
				name: "Skeleton",
				href: "/components/skeleton",
			},
			{
				name: "Slider",
				href: "/components/slider",
			},
			{
				name: "Sonner",
				href: "/components/sonner",
			},
			{
				name: "Spinner",
				href: "/components/spinner",
			},
			{
				name: "Star rating",
				href: "/components/star-rating",
			},
			{
				name: "Switch",
				href: "/components/switch",
			},
			{
				name: "Table",
				href: "/components/table",
			},
			{
				name: "Tabs",
				href: "/components/tabs",
			},
			{
				name: "Textarea",
				href: "/components/textarea",
			},
			{
				name: "Theme switcher",
				href: "/components/theme-switcher",
			},
			{
				name: "Timezone",
				href: "/components/timezone",
			},
			{
				name: "Toast",
				href: "/components/toast",
			},
			{
				name: "Toggle",
				href: "/components/toggle",
			},
			{
				name: "Toggle group",
				href: "/components/toggle-group",
			},
			{
				name: "Tooltip",
				href: "/components/tooltip",
			},
			{
				name: "Trace",
				href: "/components/trace",
			},
		],
	},
	{
		name: "",
		items: [
			{
				name: "MCP server",
				href: "/mcp-server",
				logo: "/images/mcp.svg",
			},
			{
				name: "llms.txt",
				href: "/llms.txt",
			},
		],
	},
];

export function LayoutContent({ children }: { children: ReactNode }) {
	const [contentRef, contentHeight] = useElementHeight();
	const { sidebarWidth } = useSidebarWidth();
	const computedSidebarWidth = sidebarWidth > 0 ? `${sidebarWidth}px` : undefined;
	const pathname = usePathname();
	const isFirstRender = useRef(true);

	// Move focus to the new page after client navigation, so keyboard users don't restart from the sidebar.
	useEffect(() => {
		if (isFirstRender.current) {
			isFirstRender.current = false;
			return;
		}
		document.getElementById("main")?.focus({ preventScroll: true });
	}, [pathname]);

	return (
		<div className="w-full h-full grid grid-cols-14 min-h-svh items-start col-start-2 row-start-2 col-span-full lg:col-span-1 bg-background">
			<Sidebar links={links} maxHeight={contentHeight} width={computedSidebarWidth} />
			<div
				ref={contentRef}
				className="w-full col-span-full lg:col-start-4 lg:col-span-11 flex flex-col flex-1 lg:bg-sidebar"
			>
				{children}
				<Footer />
			</div>
		</div>
	);
}
