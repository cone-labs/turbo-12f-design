"use client";
import { Home, Inbox, Settings2, Users } from "lucide-react";
import type { ManualFile } from "@/components/installation-guide";
import { Button } from "@/registry/cone-labs/button";
import generatedProps from "@/registry/cone-labs/dist/sidebar.json";
import componentCode from "@/registry/cone-labs/dist/sidebar.tsx.txt";
import { Input } from "@/registry/cone-labs/input";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarSeparator,
	SidebarTrigger,
} from "@/registry/cone-labs/sidebar";
import { ComponentConfig } from "../layout";
import type { ComponentConfigData } from "../layout";

const componentFiles: Array<ManualFile> = [
	{
		path: "@/components/cone-labs/sidebar.tsx",
		code: componentCode,
	},
];

const demoComponent = (
	<div className="w-full rounded-xl border bg-background">
		<SidebarProvider defaultOpen className="rounded-xl">
			<div className="w-full flex min-h-[320px] rounded-xl!">
				<Sidebar
					collapsible="icon"
					variant="sidebar"
					className="static inset-auto w-full h-full rounded-xl!"
				>
					<SidebarHeader className="gap-3 rounded-t-xl!">
						<div className="flex items-center justify-between">
							<span className="text-sm font-semibold truncate">Project</span>
							<SidebarTrigger className="h-7 w-7" />
						</div>
						<Input aria-label="Search" placeholder="Search" className="h-8 text-base sm:text-xs" />
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupLabel>General</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									<SidebarMenuItem>
										<SidebarMenuButton>
											<Home className="size-4" />
											Home
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton>
											<Inbox className="size-4" />
											Inbox
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton>
											<Users className="size-4" />
											Teams
										</SidebarMenuButton>
									</SidebarMenuItem>
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
						<SidebarSeparator />
						<SidebarGroup>
							<SidebarGroupLabel>Settings</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									<SidebarMenuItem>
										<SidebarMenuButton>
											<Settings2 className="size-4" />
											Preferences
										</SidebarMenuButton>
									</SidebarMenuItem>
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
					<SidebarFooter>
						<Button variant="outline" size="sm" className="w-full truncate">
							Upgrade
						</Button>
					</SidebarFooter>
				</Sidebar>
				<SidebarInset className="bg-muted/40 p-4">
					<div className="w-full flex h-full flex-col gap-4 rounded-lg border bg-background p-4">
						<div className="flex items-center justify-between">
							<h3 className="text-sm font-semibold">Dashboard</h3>
							<SidebarTrigger className="h-7 w-7" />
						</div>
						<p className="text-sm text-muted-foreground">
							Main content goes here. Toggle the sidebar to see the layout adjust.
						</p>
					</div>
				</SidebarInset>
			</div>
		</SidebarProvider>
	</div>
);

const componentConfig: ComponentConfigData = {
	header: {
		title: "Sidebar",
		description: "Responsive sidebar layout with collapsible variants and keyboard toggle.",
		href: "https://ui.shadcn.com",
		hrefText: "shadcn/ui",
	},
	content: {
		children: demoComponent,
		filename: "sidebar.tsx",
		imports: `import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
  SidebarInset,
} from "@/components/cone-labs/sidebar";
import { Input } from "@/components/cone-labs/input";
import { Button } from "@/components/cone-labs/button";
import { Home, Inbox, Settings2, Users } from "lucide-react";`,
	},
	installation: {
		componentName: "sidebar",
		dependencies: "",
		manualFiles: componentFiles,
	},
	props: generatedProps,
};

export default function Page() {
	return <ComponentConfig config={componentConfig}>{null}</ComponentConfig>;
}
