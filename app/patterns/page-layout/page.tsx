import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { Code, DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";

export const metadata: Metadata = {
	title: "Page and tile layout",
	description:
		"How pages arrange headers, tiles, side rails and container breakpoints inside the main column.",
};

const breakpoints = [
	{
		token: "@xl/main",
		width: "36rem (576px)",
		use: "Minimum two-column filter bars and wide log rows",
	},
	{
		token: "@2xl/main",
		width: "42rem (672px)",
		use: "Inline form rows, CI workflow metadata columns, 2-column check grids",
	},
	{
		token: "@max-2xl/main",
		width: "< 42rem",
		use: "Tables with long cells stack each row under its labels (data-label)",
	},
	{
		token: "@3xl/main",
		width: "48rem (768px)",
		use: "Working page horizontal gutter grows to 1.5rem (px-6); h1 steps to text-4xl; 2-column summary tiles",
	},
	{
		token: "@4xl/main",
		width: "56rem (896px)",
		use: "Main list beside compact side rail (16–18rem), 4-column board grid, observer drawer opens beside chat",
	},
	{
		token: "@5xl/main",
		width: "64rem (1024px)",
		use: "Working page gutter grows to 2rem (px-8); 12-column BentoGrid; Release | Activity split; 22rem side rail",
	},
] as const;

export default function Page() {
	return (
		<DocPage
			title="Page and tile layout"
			description="Pages stack one tile per row by default, split only when the main column container has room, and keep every list or metric band flush inside its tile."
			eyebrow="Patterns"
		>
			<DocSection
				id="frame"
				title="Page frame and tile anatomy"
				description="Every working page shares one frame: PageBody gutters, PageHeader above the dashed plum divider, then tiles spaced 1rem apart."
			>
				<Specimen
					caption="Full-bleed metric rows and divide-y lists bleed to the tile edge with -mx-4 so hairlines meet the card border cleanly."
					bodyClassName="p-4 bg-background"
				>
					<div className="flex flex-col gap-4">
						<div>
							<div className="flex flex-wrap items-end justify-between gap-3 pb-4">
								<div>
									<p className="text-xs text-muted-foreground">bakery-blog</p>
									<p className="text-xl font-semibold tracking-tight">Overview</p>
								</div>
								<span className="rounded-lg bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
									Primary action
								</span>
							</div>
							<div className="turbo-plum-divider" aria-hidden />
						</div>

						<div className="flex flex-col gap-3 rounded-xl border bg-card p-4">
							<div className="flex items-center justify-between gap-2">
								<div className="flex items-center gap-2">
									<span className="text-sm font-medium">Parts</span>
									<span className="text-xs text-muted-foreground tabular-nums">4/10 merged</span>
								</div>
								<ChevronRight className="size-4 text-muted-foreground" aria-hidden />
							</div>
							<div className="-mx-4 grid grid-cols-3 border-y [&>*]:border-r [&>*:last-child]:border-r-0">
								{[
									["Merged", "4"],
									["Running", "2"],
									["Waiting", "1"],
								].map(([label, value]) => (
									<div key={label} className="px-4 py-2.5">
										<p className="text-xs text-muted-foreground">{label}</p>
										<p className="text-lg font-semibold tabular-nums">{value}</p>
									</div>
								))}
							</div>
							<ul className="-mx-4 -mb-4 divide-y">
								{["Auth middleware", "Billing webhook"].map((row) => (
									<li
										key={row}
										className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
									>
										<span className="font-medium">{row}</span>
										<span className="text-xs text-muted-foreground">Done</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</Specimen>
				<FactList
					rows={[
						{
							term: "PageBody",
							detail: (
								<>
									Full-width by default (<Code>px-4 @3xl/main:px-6 @5xl/main:px-8</Code>); pass{" "}
									<Code>narrow</Code> (<Code>max-w-4xl mx-auto</Code>) for prose or settings so{" "}
									<Code>PageHeader</Code> and its content share one column.
								</>
							),
						},
						{
							term: "Vertical rhythm",
							detail: (
								<>
									<Code>mb-6</Code> below the plum divider, <Code>gap-4</Code> between sibling
									tiles, <Code>space-y-6</Code> between major page bands (<Code>People</Code>,{" "}
									<Code>Settings</Code>), and <Code>p-4 gap-3</Code> inside each <Code>Tile</Code>.
								</>
							),
						},
						{
							term: "Filter bars",
							detail:
								"Chip and tab rows stay on one horizontal line with scroll-fade-x and never wrap into two uneven rows.",
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="arrangements"
				title="Three arrangements"
				description="Start with one tile per row. Add a second column only when the content genuinely benefits from side-by-side comparison or a compact reference rail."
			>
				<Specimen bodyClassName="p-4 bg-background">
					<div className="grid gap-4 md:grid-cols-3">
						<div className="flex flex-col gap-2 rounded-lg border bg-card p-3">
							<p className="text-sm font-medium">1. Vertical stack (default)</p>
							<p className="text-xs text-muted-foreground text-pretty">
								One tile per row (<Code>space-y-4</Code>). Used by Overview, CI and Logs.
							</p>
							<div className="mt-1 flex flex-col gap-1.5">
								<div className="h-6 rounded border bg-muted" />
								<div className="h-6 rounded border bg-muted" />
								<div className="h-6 rounded border bg-muted" />
							</div>
						</div>

						<div className="flex flex-col gap-2 rounded-lg border bg-card p-3">
							<p className="text-sm font-medium">2. Peer 2-column grid</p>
							<p className="text-xs text-muted-foreground text-pretty">
								Equal summaries at <Code>@3xl/main</Code>–<Code>@5xl/main</Code> (Analytics, Release
								| Activity).
							</p>
							<div className="mt-1 grid grid-cols-2 gap-1.5">
								<div className="h-9 rounded border bg-muted" />
								<div className="h-9 rounded border bg-muted" />
								<div className="h-9 rounded border bg-muted" />
								<div className="h-9 rounded border bg-muted" />
							</div>
						</div>

						<div className="flex flex-col gap-2 rounded-lg border bg-card p-3">
							<p className="text-sm font-medium">3. List + side rail</p>
							<p className="text-xs text-muted-foreground text-pretty">
								Primary list beside a 16–22rem reference rail at <Code>@4xl/main</Code> (Members |{" "}
								Roles, Person).
							</p>
							<div className="mt-1 grid grid-cols-[minmax(0,1fr)_3.5rem] gap-1.5">
								<div className="flex flex-col gap-1.5">
									<div className="h-9 rounded border bg-muted" />
									<div className="h-9 rounded border bg-muted" />
								</div>
								<div className="h-full rounded border bg-muted" />
							</div>
						</div>
					</div>
				</Specimen>
				<FactList
					rows={[
						{
							term: "Canonical Overview order",
							detail:
								"Simple and Detailed views keep one order: Progress, Map, Needs you, Parts, Release (or Release | Activity), Tool errors, Blockers, Timeline, Models. Blockers and Needs you never share a row.",
						},
						{
							term: "No card in a card",
							detail:
								"Use a Tile for a dashboard section or actionable board object; use 1px hairlines (divide-y or SettingsGroup) for rows inside a card.",
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="breakpoints"
				title="Main container breakpoints"
				description="The desktop sidebar takes 16–18rem, so the window width is not the page width. Pages query #main (@container/main); viewport breakpoints stay only for the outer shell, dialogs and standalone auth pages."
			>
				<Specimen>
					<div
						role="region"
						aria-label="Main container breakpoints"
						// biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-scrollable table region per WCAG 2.1.1 / responsive-table
						tabIndex={0}
						className="overflow-x-auto"
					>
						<table className="w-full text-left text-sm">
							<thead className="border-b bg-muted/50 text-xs text-muted-foreground">
								<tr>
									<th scope="col" className="px-4 py-2.5 font-medium">
										Container query
									</th>
									<th scope="col" className="px-4 py-2.5 font-medium">
										Width
									</th>
									<th scope="col" className="px-4 py-2.5 font-medium">
										Where the factory uses it
									</th>
								</tr>
							</thead>
							<tbody className="divide-y">
								{breakpoints.map((b) => (
									<tr key={b.token}>
										<th
											scope="row"
											className="px-4 py-3 font-mono text-xs font-medium whitespace-nowrap"
										>
											{b.token}
										</th>
										<td className="px-4 py-3 font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
											{b.width}
										</td>
										<td className="px-4 py-3 text-muted-foreground text-pretty">{b.use}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Specimen>
				<DoDont>
					<Verdict
						kind="do"
						title="Query @container/main so toggling the sidebar reflows grids and stacked tables immediately."
					/>
					<Verdict
						kind="dont"
						title="Use sm:, md:, or xl: inside #main pages, where an open sidebar hides 18rem of the viewport."
					/>
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
