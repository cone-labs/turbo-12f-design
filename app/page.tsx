import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Code, DocSection } from "@/components/doc";
import { ForesightLink as Link } from "@/components/link";
import { site } from "@/lib/site";
import { Button } from "@/registry/cone-labs/button";

const sections = [
	{
		title: "Foundations",
		body: "Colour, type, spacing and radius, motion and the four racing cues, each with live examples and the tokens to download.",
		links: [
			{ name: "Colour", href: "/foundations/colour" },
			{ name: "Typography", href: "/foundations/typography" },
			{ name: "Racing cues", href: "/foundations/racing" },
		],
	},
	{
		title: "Patterns",
		body: "How pages are laid out: widths, Simple and Detailed, action next to information, urgent first, empty states, the sidebar, the conversation and the mock UI templates.",
		links: [
			{ name: "Page widths", href: "/patterns/page-widths" },
			{ name: "Simple and detailed", href: "/patterns/simple-detailed" },
			{ name: "Mock UI templates", href: "/patterns/mock-ui-templates" },
		],
	},
	{
		title: "Brand",
		body: "The R1C2 mark, logotype and app icon in SVG and PNG, naming, the safety area, what to avoid, and the footer wordmark.",
		links: [
			{ name: "Assets", href: "/brand" },
			{ name: "Naming and usage", href: "/brand/usage" },
			{ name: "Footer wordmark", href: "/brand/footer-wordmark" },
		],
	},
	{
		title: "Components",
		body: "Base UI components and AI elements forked from Optics and restyled with these tokens. Install them with the shadcn CLI or from npm as @cone-labs/design.",
		links: [
			{ name: "All components", href: "/components" },
			{ name: "AI elements", href: "/ai-elements" },
			{ name: "Installation", href: "/installation" },
		],
	},
];

const install = [
	{
		title: "shadcn registry @cone-labs",
		body: "Copies each component's source into components/cone-labs/, with what it depends on. Add the registry to components.json once.",
		code: `"@cone-labs": "${site.url}/r/{name}.json"\nnpx shadcn@latest add @cone-labs/button`,
	},
	{
		title: "npm package @cone-labs/design",
		body: "Compiled components with types, one entry point each, and a stylesheet with the tokens, theme and motion.",
		code: `npm install @cone-labs/design\nimport { Button } from "@cone-labs/design/button";`,
	},
];

export default function Home() {
	return (
		<main id="main" tabIndex={-1} className="flex flex-col flex-1 bg-background">
			<header className="flex flex-col gap-6 p-6 lg:p-12 lg:pb-16">
				<BrandMark className="h-8" title={null} />
				<div className="flex flex-col gap-3">
					<h1 className="text-48 font-semibold text-balance">{site.name}</h1>
					<p className="text-muted-foreground text-20 max-w-[60ch] text-pretty">
						The patterns and brand of the {site.product} Cloud Software Factory: obsidian, plum and
						electric orchid, Geist type, and a few racing cues that each mean one thing.
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-3">
					<Button
						size="lg"
						nativeButton={false}
						render={
							<Link href="/foundations/colour">
								Start with colour
								<ArrowRight aria-hidden />
							</Link>
						}
					/>
					<Button
						size="lg"
						variant="outline"
						nativeButton={false}
						render={<Link href="/brand">Brand assets</Link>}
					/>
					<Button
						size="lg"
						variant="outline"
						nativeButton={false}
						render={<Link href="/installation">Install</Link>}
					/>
				</div>
			</header>
			<div className="turbo-plum-divider mx-6 lg:mx-12" aria-hidden />

			<div className="flex flex-col gap-12 p-6 lg:p-12">
				<DocSection id="contents" title="What is here">
					<ul className="flex flex-col divide-y border-y">
						{sections.map((section) => (
							<li
								key={section.title}
								className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[12rem_minmax(0,1fr)_auto]"
							>
								<h3 className="font-semibold">{section.title}</h3>
								<p className="text-muted-foreground text-pretty max-w-[68ch]">{section.body}</p>
								<ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm md:flex-col md:items-end">
									{section.links.map((link) => (
										<li key={link.href}>
											<Link href={link.href} className="text-primary underline underline-offset-3">
												{link.name}
											</Link>
										</li>
									))}
								</ul>
							</li>
						))}
					</ul>
				</DocSection>

				<DocSection
					id="install"
					title="Use it in your app"
					description="The same components ship two ways. Copy the source when you want to change it; install the package when you want updates."
				>
					<ul className="grid gap-6 border-y py-5 md:grid-cols-2">
						{install.map((way) => (
							<li key={way.title} className="flex min-w-0 flex-col gap-3">
								<h3 className="font-semibold">{way.title}</h3>
								<p className="text-muted-foreground text-pretty">{way.body}</p>
								<pre
									dir="ltr"
									tabIndex={0}
									className="overflow-x-auto rounded-lg border bg-muted px-4 py-3 font-mono text-sm"
								>
									{way.code}
								</pre>
							</li>
						))}
					</ul>
					<p className="text-sm">
						<Link href="/installation" className="text-primary underline underline-offset-3">
							Full installation steps
						</Link>
					</p>
				</DocSection>

				<DocSection id="rules" title="Five rules that run through everything">
					<ol className="flex flex-col divide-y border-y">
						{[
							[
								"Orchid is rare.",
								"The one main button, links, the active indicator and the mark. Nothing else.",
							],
							[
								"Hairlines, not boxes.",
								"Hierarchy comes from size, weight and shade before any border.",
							],
							[
								"Action next to information.",
								"Every status has the button that resolves it beside it, or is plainly informational.",
							],
							["Urgent first.", "What needs a person is on top, then in progress, then done."],
							[
								"No serif, no capitals, no fake data.",
								"Geist Sans and Mono, sentence case, only the words and numbers that exist.",
							],
						].map(([title, body], i) => (
							<li
								key={title}
								className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[2rem_minmax(0,18rem)_1fr]"
							>
								<span className="font-mono text-sm tabular-nums text-muted-foreground">
									{i + 1}
								</span>
								<span className="font-medium">{title}</span>
								<span className="text-muted-foreground text-pretty">{body}</span>
							</li>
						))}
					</ol>
				</DocSection>

				<DocSection id="origin" title="Built on Optics">
					<p className="max-w-[68ch] text-muted-foreground text-pretty">
						This is a fork of{" "}
						<Link
							href={site.upstream}
							className="text-primary underline underline-offset-3"
							target="_blank"
							rel="noopener noreferrer"
						>
							Optics
							<span className="sr-only"> (opens in a new tab)</span>
						</Link>{" "}
						by Agustín Mayol, MIT licensed, with its components restyled for turbo-12f. The theme
						lives in <Code>app/tokens.css</Code>, which is a copy of the product’s single token
						file.
					</p>
				</DocSection>
			</div>
		</main>
	);
}
