import { VercelToolbar } from "@vercel/toolbar/next";
import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import "./globals.css";
import { motionPauseScript } from "@/registry/cone-labs/lib/motion";
import { Toaster } from "@/registry/cone-labs/sonner";
import { site } from "@/lib/site";
import { Header } from "./header";
import { LayoutContent, links } from "./layout-content";
import { SidebarWidthProvider } from "./sidebar-width-provider";
import { ThemeProvider } from "./theme-provider";

export const metadata: Metadata = {
	title: { default: site.name, template: `%s · ${site.name}` },
	description: site.description,
	keywords: [
		"turbo-12f",
		"design system",
		"Cloud Software Factory",
		"design tokens",
		"React components",
		"Base UI",
		"shadcn registry",
		"brand kit",
	],
	applicationName: site.name,
	metadataBase: new URL(site.url),
	alternates: {
		canonical: "/",
		languages: {
			"en-US": "/",
		},
	},
	openGraph: {
		title: site.name,
		description: site.description,
		url: site.url,
		siteName: site.name,
	},
	appleWebApp: {
		title: site.name,
	},
	icons: {
		icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
		apple: "/apple-icon.png",
	},
	other: {
		"text-scale": "scale",
	},
};

export const viewport: Viewport = {
	colorScheme: "light dark",
	themeColor: [
		{ media: "(prefers-color-scheme: dark)", color: "#0c0c0c" },
		{ media: "(prefers-color-scheme: light)", color: "#faf8fa" },
	],
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const shouldInjectToolbar = Boolean(process.env.VERCEL);
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: site.name,
		url: site.url,
		description: site.description,
	};

	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* Applies a saved "Pause animations" choice before first paint. */}
				<script dangerouslySetInnerHTML={{ __html: motionPauseScript }} />
			</head>
			<body className="font-sans antialiased bg-background grid grid-cols-[1fr_minmax(0,1280px)_1fr] grid-rows-[1fr_auto]">
				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:inset-s-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
				>
					Skip to content
				</a>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(jsonLd).replaceAll("<", String.raw`\u003c`),
					}}
				/>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<ViewTransition>
						<SidebarWidthProvider>
							<div className="col-start-1 row-start-1 lg:border-e lg:border-b border-dashed bg-background sticky top-0 z-20" />
							<div className="col-start-2 row-start-1 border-b z-50 bg-background sticky top-0">
								<Header links={links} />
							</div>
							<div className="col-start-3 row-start-1 lg:border-s lg:border-b border-dashed bg-background sticky top-0 z-20" />

							<div className="col-start-1 row-start-2 lg:border-e" />
							<LayoutContent>{children}</LayoutContent>
							<div className="col-start-3 row-start-2 lg:border-s sticky top-0" />
						</SidebarWidthProvider>
						<Toaster />
						{shouldInjectToolbar && <VercelToolbar />}
					</ViewTransition>
				</ThemeProvider>
			</body>
		</html>
	);
}
