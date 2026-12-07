import { Download, X } from "lucide-react";
import type { Metadata } from "next";
import { Code, DocPage, DocSection, FactList, Prose } from "@/components/doc";
import { ForesightLink as Link } from "@/components/link";
import { Button } from "@/registry/cone-labs/button";

export const metadata: Metadata = {
	title: "Mock UI templates",
	description:
		"The picture a person approves before anything is built follows the same design as the product.",
};

const typeRoles = [
	["Page title", "36px / 600 / −0.03em / line 1.1", "All projects, Board, Settings headers"],
	[
		"Display (hero, timer)",
		"56 to 64px / 600 / −0.03em / line 1.05",
		"text-56 and text-64, the marketing site",
	],
	[
		"Section heading",
		"16px / 600, count muted beside it",
		"Needs you 15, In progress 1, Finished 4",
	],
	["Row title", "16px / 500", "Project and conversation rows on All projects"],
	[
		"Description, meta, breadcrumb",
		"14px / 400 / muted-foreground",
		"The description under a header; the project name above Board",
	],
	["Group label", "12px / 500 / muted", "Not in a team, in the project list"],
];

const typeRules = [
	{
		term: "Geist Sans everywhere",
		detail:
			"Geist Mono only for numbers people compare ($1,120 / $1,500, 08:30, #11 on a board card), with tabular-nums. Never a serif in the turbo-12f designs; the Project colours design keeps the project's own type.",
	},
	{
		term: "Sentence case",
		detail: "Never ALL-CAPS labels (Needs you, not NEEDS YOU). No letter-spaced eyebrows.",
	},
	{
		term: "Hierarchy order",
		detail:
			"Size, then weight, then shade. A comment's author is 500 white; what it says is 14px muted.",
	},
	{
		term: "Short labels wrap",
		detail:
			'They are never cut with an ellipsis. The factory truncates only identifiers in the sidebar; a quadrant name or a chip does not get "Important & Urge…".',
	},
];

const space = [
	{
		term: "Spacing scale",
		detail:
			".25 / .5 / .75 / 1 / 1.5 / 2 / 2.5 / 3 / 4.5rem. Rows are 1rem above and below the text; page header to content 1.5rem; section to section 2.5rem; page gutter clamp(1rem, 4vw, 2.5rem).",
	},
	{
		term: "One radius",
		detail:
			"--radius: .625rem, and one small step (.375rem) for things inside a control. Round controls only where the factory does: avatars, switches.",
	},
	{
		term: "Centred or full width",
		detail:
			"Never a narrow column pinned to the leading edge. A reading column is 42rem and centred; lists and grids use the full width (Settings rows run edge to edge of the content area).",
	},
];

const borders = [
	{
		term: "Hairline for rows, box for objects",
		detail:
			"A 1px hairline (--border) separates rows and sections; a box is for an object you can act on. All projects is one list with a hairline under each row. Settings is key and value rows. Only the board draws cards, because a ticket is a thing you drag.",
	},
	{ term: "No card in a card", detail: "If something sits inside a box, the box goes." },
	{
		term: "Shade for state",
		detail:
			"A muted row (Finished) is a lighter text colour on the same ground, not an outlined box. Fields and wells use the --muted fill, not a heavier border.",
	},
	{
		term: "Plum divider",
		detail:
			"The dashed plum divider (.turbo-plum-divider, 2px dashed --plum-rule) goes under every app page header. The mock draws it under app page headers only; hero sections get none.",
	},
	{
		term: "No trim, shadows or gradients",
		detail:
			"The factory uses a 10px plum trim only at the foot of a card; a mock page has no card to hang it on.",
	},
];

const blocks = [
	{
		term: "Header",
		detail:
			"Breadcrumb or eyebrow (14px muted), title, one muted description, actions at the trailing edge, then the divider.",
	},
	{
		term: "List row",
		detail:
			"Status mark, title (500) with its muted description under it, the item's own detail at the trailing edge in plain text, hairline below.",
	},
	{
		term: "Action next to the information",
		detail:
			"One primary action per screen, in the header; a row's own action is a small ghost button (Review, Start). Orchid is only the primary action, the active nav item and links.",
	},
	{
		term: "Status",
		detail:
			'A mark, a word and a colour, never colour alone: a ring and a check with Done, a warning icon with "… is stuck and needs you".',
	},
	{
		term: "Empty states",
		detail:
			"Say one thing and offer one button. The mock never invents empty-state copy: with no items the screen is its header and its one button.",
	},
	{
		term: "Grids match the data",
		detail:
			"Columns on the board are the stages; a matrix is four quadrants; a day is a time column with each block placed at its start and as tall as it lasts.",
	},
];

const cues = [
	[
		"kerb",
		"Needs a person now",
		"Needs you rows, Answer 4 questions banner",
		"Overdue or waiting item, the first quadrant of a matrix",
	],
	["kerb-danger", "A failed check needs action", "Stuck board card", "Overdue or failed item"],
	[
		"racing-line",
		"Progress already driven",
		"Stage line above the board columns",
		"Budget and level progress bars",
	],
	[
		"track-dots",
		"Not reached yet",
		"Rest of the line on Progress",
		"Days still to go on a countdown",
	],
	["chequered", "Finished", "Finished heading, Done cards", "A done row, a started countdown"],
];

const avoid = [
	"Boxes inside boxes, heavy borders everywhere, a card per row.",
	"Emoji as icons; every illustration is drawn from the item's own picture or a plain geometric plate.",
	"Truncated short labels, mono-font chips, ALL-CAPS letter-spaced labels.",
	"Gradient text, glow, confetti and fireworks, glass blur, drop shadows.",
	'A chart on a screen whose items are not numbers; four key numbers and a "recent" list on every page.',
	"A grid that does not match the data (two columns for a four-quadrant matrix) and a large empty area under short content.",
	"Two primary buttons on one screen; the primary action repeated in the header and again below the list.",
];

function SimpleTable({ head, rows }: { head: Array<string>; rows: Array<Array<string>> }) {
	return (
		<div
			role="region"
			aria-label={head.join(", ")}
			// biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-scrollable table region
			tabIndex={0}
			className="relative scroll-fade-x"
		>
			<table className="w-full min-w-[34rem] text-sm">
				<thead>
					<tr className="border-y text-start text-muted-foreground">
						{head.map((h) => (
							<th key={h} scope="col" className="py-2 pe-6 font-medium">
								{h}
							</th>
						))}
					</tr>
				</thead>
				<tbody className="divide-y border-b align-top">
					{rows.map((row) => (
						<tr key={row[0]}>
							{row.map((cell, i) => (
								<td
									key={i}
									className={
										i === 0
											? "py-3 pe-6 font-medium text-pretty"
											: "py-3 pe-6 text-muted-foreground text-pretty"
									}
								>
									{i === 0 && head[0] === "Cue" ? <Code>{cell}</Code> : cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export default function Page() {
	return (
		<DocPage
			title="Mock UI templates"
			description="The mock UI is drawn by the factory and must look like the same family as the product around it. These are the rules the factory UI already follows, measured on its own screens, and the rules every template obeys."
			eyebrow="Patterns"
		>
			<div className="flex flex-wrap items-center gap-3">
				<Button
					variant="outline"
					size="sm"
					nativeButton={false}
					render={
						<Link href="/docs/mock-templates.md" download>
							<Download aria-hidden />
							Download as Markdown
						</Link>
					}
				/>
				<p className="text-sm text-muted-foreground">
					Source: <Code>design/mock-templates.md</Code> in the turbo-12f repository.
				</p>
			</div>

			<DocSection
				id="type"
				title="Type"
				description={
					<>
						Measured on the factory’s own screens. Tokens come from{" "}
						<Link
							href="/foundations/colour#download"
							className="text-primary underline underline-offset-3"
						>
							tokens.css
						</Link>
						.
					</>
				}
			>
				<SimpleTable
					head={["Role", "Size / weight", "Where the factory does it"]}
					rows={typeRoles}
				/>
				<FactList rows={typeRules} />
			</DocSection>

			<DocSection id="space" title="Space and shape">
				<FactList rows={space} />
			</DocSection>

			<DocSection id="borders" title="Borders versus shade">
				<FactList rows={borders} />
			</DocSection>

			<DocSection id="blocks" title="Building blocks">
				<FactList rows={blocks} />
			</DocSection>

			<DocSection
				id="cues"
				title="Racing cues: only with their meanings"
				description={
					<>
						At most one or two per screen, each as in the factory. Do not use a cue as decoration.
						No cue means nothing is wrong, nothing is being waited on, nothing is finished. See{" "}
						<Link href="/foundations/racing" className="text-primary underline underline-offset-3">
							racing cues
						</Link>
						.
					</>
				}
			>
				<SimpleTable head={["Cue", "Means", "Factory example", "Mock use"]} rows={cues} />
			</DocSection>

			<DocSection id="avoid" title="What to avoid" description="Each one was in an earlier mock.">
				<ul className="flex flex-col divide-y border-y">
					{avoid.map((item) => (
						<li key={item} className="flex items-start gap-2 py-3 text-pretty">
							<X className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
							<span>
								<span className="sr-only">Avoid: </span>
								{item}
							</span>
						</li>
					))}
				</ul>
				<Prose>
					<p>
						Related: <Link href="/patterns/page-widths">page widths</Link>,{" "}
						<Link href="/patterns/empty-states">empty states</Link> and{" "}
						<Link href="/patterns/action-next-to-info">action next to info</Link>.
					</p>
				</Prose>
			</DocSection>
		</DocPage>
	);
}
