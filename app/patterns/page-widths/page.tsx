import type { Metadata } from "next";
import {
	Code,
	DoDont,
	DocPage,
	DocSection,
	FactList,
	Prose,
	Specimen,
	Verdict,
} from "@/components/doc";

export const metadata: Metadata = {
	title: "Page widths and reading columns",
	description: "Working pages use the whole width; prose and forms keep a centred column.",
};

const widths = [
	{
		name: "Working page",
		value: "100%",
		width: "100%",
		use: "Tables, boards, lists and diagrams gain from the width. Padding follows #main: 1rem by default, 1.5rem from @3xl/main, 2rem from @5xl/main.",
	},
	{
		name: "Narrow page",
		value: "56rem",
		width: "56rem",
		use: "A page that is mostly prose or one form. Centred, never against the leading edge (max-w-4xl, mx-auto).",
	},
	{
		name: "Mock UI reading column",
		value: "42rem",
		width: "42rem",
		use: "In a mock template a reading column is 42rem and centred; lists and grids use the full width. Never a narrow column pinned to the leading edge.",
	},
	{
		name: "Prose",
		value: "68ch",
		width: "68ch",
		use: "Documentation text and long descriptions. The reading column, whatever the page width.",
	},
] as const;

export default function Page() {
	return (
		<DocPage
			title="Page widths and reading columns"
			description="Width follows the content. Data takes the room it needs; sentences stay at a length people can read."
			eyebrow="Patterns"
		>
			<DocSection
				id="widths"
				title="Four widths"
				description="Each bar is capped at its width and shrinks with the screen, as the real page does. Page gutter is clamp(1rem, 4vw, 2.5rem) in mock templates."
			>
				<Specimen>
					<ul className="divide-y">
						{widths.map((w) => (
							<li key={w.name} className="flex flex-col gap-2 px-5 py-4">
								<div className="flex flex-wrap items-baseline gap-x-3">
									<p className="font-medium">{w.name}</p>
									<p className="font-mono text-sm tabular-nums text-muted-foreground">{w.value}</p>
								</div>
								<div className="h-3">
									<div
										className="h-3 rounded-sm bg-foreground/80"
										style={{ width: w.width, maxWidth: "100%" }}
									/>
								</div>
								<p className="text-sm text-muted-foreground max-w-[68ch] text-pretty">{w.use}</p>
							</li>
						))}
					</ul>
				</Specimen>
			</DocSection>

			<DocSection
				id="narrow"
				title="Narrow means centred"
				description="A narrow page is a column in the middle of the screen. Pinned to the leading edge it leaves a dead half-screen on a wide display."
			>
				<DoDont>
					<Verdict kind="do" title="Centre the column and leave equal space on both sides.">
						<div className="rounded-lg border bg-card p-3">
							<div className="mx-auto flex w-3/5 flex-col gap-1.5">
								<div className="h-2 w-2/3 rounded-sm bg-foreground/80" />
								<div className="h-2 rounded-sm bg-muted-foreground/40" />
								<div className="h-2 w-5/6 rounded-sm bg-muted-foreground/40" />
							</div>
						</div>
					</Verdict>
					<Verdict kind="dont" title="Cap the width and hang it on the leading edge.">
						<div className="rounded-lg border bg-card p-3">
							<div className="flex w-3/5 flex-col gap-1.5">
								<div className="h-2 w-2/3 rounded-sm bg-foreground/80" />
								<div className="h-2 rounded-sm bg-muted-foreground/40" />
								<div className="h-2 w-5/6 rounded-sm bg-muted-foreground/40" />
							</div>
						</div>
					</Verdict>
				</DoDont>
			</DocSection>

			<DocSection id="rules" title="Rules">
				<FactList
					rows={[
						{
							term: "Full width for data",
							detail: "A table or board is never squeezed into a reading column to look tidy.",
						},
						{
							term: "Columns reflow below 36rem",
							detail:
								"One column under 36rem and no horizontal scroll at 320px, or at 1280px with 400% zoom. Short labels wrap; they are never truncated with an ellipsis.",
						},
						{
							term: "Fill the page with its data",
							detail:
								"Shape the grid to the content: four quadrants for a matrix, a time column for a schedule, bars for limits. No empty half-screens.",
						},
						{
							term: "One tile per row by default",
							detail:
								"Stack tiles vertically with gap-4. Only split into a two-column grid (@4xl/main or @5xl/main) or a main list with a compact side rail (such as Members beside Roles) when the paired items are peer summaries or reference.",
						},
						{
							term: "Overview order",
							detail:
								"Simple and Detailed views keep one order: Progress, Map, Needs you, Parts, Release (or Release | Activity), Tool errors, Blockers, Timeline, Models. Blockers and Needs you never share a row.",
						},
						{
							term: "In the factory",
							detail: (
								<>
									The page body is <Code>PageBody</Code>; a prose or form page passes{" "}
									<Code>narrow</Code> so the header and content share one centred column.
								</>
							),
						},
					]}
				/>
				<Prose>
					<p>
						This documentation follows its own rule: the frame is 1280px, prose is held to 68ch, and
						tables use the full column.
					</p>
				</Prose>
			</DocSection>
		</DocPage>
	);
}
