import type { Metadata } from "next";
import { Code, DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";

export const metadata: Metadata = {
	title: "Spacing and radius",
	description: "One spacing scale, one radius, hairlines instead of boxes.",
};

const spacing = [
	{ rem: "0.25", tw: "1", use: "Icon to text, tight chips" },
	{ rem: "0.5", tw: "2", use: "Gap inside a control group" },
	{ rem: "0.75", tw: "3", use: "Gap between related rows" },
	{ rem: "1", tw: "4", use: "Row padding, card padding" },
	{ rem: "1.5", tw: "6", use: "Page padding on mobile, form field gap" },
	{ rem: "2", tw: "8", use: "Gap between sections" },
	{ rem: "2.5", tw: "10", use: "Section breaks in mock templates, footer columns" },
	{ rem: "3", tw: "12", use: "Page padding on desktop, hero spacing" },
	{ rem: "4.5", tw: "18", use: "Large breaks in mock templates" },
] as const;

const radii = [
	{ cls: "rounded-sm", name: "sm", calc: "radius − 4px", use: "Chips, inline code" },
	{ cls: "rounded-md", name: "md", calc: "radius − 2px", use: "Inputs, small buttons" },
	{
		cls: "rounded-lg",
		name: "lg",
		calc: "radius = 0.625rem",
		use: "Buttons, cards, popovers (the base)",
	},
	{ cls: "rounded-xl", name: "xl", calc: "radius + 4px", use: "Dialogs, empty-state frames" },
	{ cls: "rounded-2xl", name: "2xl", calc: "radius + 8px", use: "Large media frames" },
] as const;

export default function Page() {
	return (
		<DocPage
			title="Spacing and radius"
			description="Eight spacing steps and one radius. Structure comes from hairlines and alignment before it comes from boxes."
			eyebrow="Foundations"
		>
			<DocSection
				id="spacing"
				title="Spacing scale"
				description="0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3 and 4.5rem. Nothing between the steps."
			>
				<Specimen>
					<ul className="divide-y">
						{spacing.map((s) => (
							<li
								key={s.rem}
								className="grid grid-cols-[4.5rem_1fr] items-center gap-4 px-5 py-3 sm:grid-cols-[4.5rem_14rem_1fr]"
							>
								<span className="font-mono text-sm tabular-nums">{s.rem}rem</span>
								<span className="hidden sm:block">
									<span
										className="block h-3 rounded-sm bg-foreground/80"
										style={{ width: `${s.rem}rem` }}
									/>
								</span>
								<span className="text-sm text-muted-foreground text-pretty">
									<Code>{`gap-${s.tw}`}</Code> · {s.use}
								</span>
							</li>
						))}
					</ul>
				</Specimen>
				<FactList
					rows={[
						{
							term: "Gaps",
							detail:
								"Page header to content is 1.5rem (mb-6); sibling tiles use 1rem (gap-4); major page bands (Settings, People) use 1.5rem (space-y-6); inside a Tile use 1rem padding (p-4) and 0.75rem between header and body (gap-3), bleeding full-width rows with -mx-4. Mock templates keep 1rem row padding and 2.5rem between sections.",
						},
						{
							term: "Page padding",
							detail:
								"Working pages follow the main column container: px-4 by default, px-6 from @3xl/main, px-8 from @5xl/main; mock templates use clamp(1rem, 4vw, 2.5rem); documentation pages use 1.5rem and 3rem.",
						},
						{
							term: "Touch targets",
							detail:
								"At least 24 by 24 CSS px (and 2rem+ for primary controls) via min-block-size plus padding, never a fixed height, so text spacing overrides never clip; icon-only buttons keep an accessible label and tooltip.",
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="radius"
				title="Radius"
				description="One base radius of 0.625rem (--radius). Every other corner is derived from it, so they always agree."
			>
				<Specimen>
					<ul className="divide-y">
						{radii.map((r) => (
							<li
								key={r.name}
								className="grid grid-cols-[5rem_1fr] items-center gap-4 px-5 py-4 sm:grid-cols-[5rem_8rem_1fr]"
							>
								<span className="font-mono text-sm tabular-nums">{r.name}</span>
								<span className={`hidden sm:block h-12 w-24 border bg-muted ${r.cls}`} />
								<span className="text-sm text-muted-foreground text-pretty">
									<Code>{r.cls}</Code> · {r.calc} · {r.use}
								</span>
							</li>
						))}
					</ul>
				</Specimen>
				<FactList
					rows={[
						{
							term: "Squircle",
							detail: (
								<>
									Where supported, corners use <Code>corner-shape: superellipse(1.333)</Code> so
									they read as the same curve as the brand mark. Opt out with{" "}
									<Code>squircle-none</Code>.
								</>
							),
						},
						{
							term: "Small step",
							detail:
								"One smaller radius (0.375rem) for things inside a control. Round shapes only where the factory uses them: avatars and switches.",
						},
						{ term: "App icons", detail: "Radius is 112 / 512 of the icon width." },
						{
							term: "Shadows",
							detail:
								"None for structure. A 1px hairline or a --card step does that job; overlays may use the standard popover shadow.",
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="hairlines"
				title="Hairlines, not boxes"
				description="A list is rows separated by 1px lines. A card exists only where it holds a different kind of thing, such as a form field or one outer frame."
			>
				<DoDont>
					<Verdict
						kind="do"
						title="Rows with hairline separators, hierarchy from weight and shade."
					>
						<ul className="divide-y border-y">
							{["Plan confirmed", "Build running", "Release waiting"].map((row, i) => (
								<li key={row} className="flex items-baseline justify-between gap-3 py-3">
									<span className="font-medium">{row}</span>
									<span className="font-mono text-sm tabular-nums text-muted-foreground">
										{i + 1} of 3
									</span>
								</li>
							))}
						</ul>
					</Verdict>
					<Verdict kind="dont" title="A box around every row, and a box around the boxes.">
						<div className="flex flex-col gap-2 rounded-lg border bg-card p-3">
							{["Plan confirmed", "Build running", "Release waiting"].map((row) => (
								<div key={row} className="rounded-lg border bg-muted p-3 font-medium">
									{row}
								</div>
							))}
						</div>
					</Verdict>
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
