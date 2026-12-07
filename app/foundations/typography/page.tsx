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
	title: "Typography",
	description: "Geist Sans for everything, Geist Mono for numbers and code, no serif.",
};

const scale = [
	{ cls: "text-72", range: "36 to 72px", use: "Marketing hero only. Never inside the app." },
	{ cls: "text-56", range: "28 to 56px", use: "Section opener on a landing page." },
	{ cls: "text-40", range: "20 to 40px", use: "Large statement or big number." },
	{
		cls: "text-32",
		range: "18 to 32px",
		use: "Page title on documentation pages. The factory's own page title is 36px / 600 / line 1.1.",
	},
	{ cls: "text-24", range: "16 to 24px", use: "Section title." },
	{ cls: "text-20", range: "14.4 to 20px", use: "Lead sentence under a page title." },
] as const;

const body = [
	{
		cls: "text-base",
		text: "Body, 15 to 16px, weight 400. Foreground for values, muted for descriptions.",
	},
	{ cls: "text-sm", text: "Small, 0.875rem, muted. Metadata, captions, row details." },
	{ cls: "text-xs", text: "Extra small, 0.75rem. Table cells in dense lists, keyboard hints." },
] as const;

export default function Page() {
	return (
		<DocPage
			title="Typography"
			description="Two families on every surface. Size, weight and shade rank things before a border does."
			eyebrow="Foundations"
		>
			<DocSection
				id="families"
				title="Families"
				description="Both ship in the geist package. Noto sits behind them for scripts Geist does not have."
			>
				<div className="grid gap-8 md:grid-cols-2">
					<Specimen
						caption={
							<>
								Geist Sans, <Code>font-sans</Code>. UI, headings, body, statements.
							</>
						}
					>
						<div className="flex flex-col gap-2 p-6">
							<p className="text-48 font-semibold">Ask, confirm, run, release.</p>
							<p className="text-muted-foreground">Abcdefghijklmnopqrstuvwxyz 0123456789</p>
						</div>
					</Specimen>
					<Specimen
						caption={
							<>
								Geist Mono, <Code>font-mono</Code>. Code, commands, flags, IDs, hashes and numbers
								compared in a column.
							</>
						}
					>
						<div className="flex flex-col gap-2 p-6 font-mono">
							<p className="text-2xl tabular-nums">t12 run --lane 2</p>
							<p className="text-muted-foreground tabular-nums">a3f9c1e 12 checks 4m 12s</p>
						</div>
					</Specimen>
				</div>
				<FactList
					rows={[
						{
							term: "Sans stack",
							detail: (
								<Code>
									Geist, Noto Sans Variable, Noto Sans, Symbols Nerd Font Mono, Noto Sans CJK, Noto
									Sans Thai/Arabic/Hebrew, system-ui
								</Code>
							),
						},
						{
							term: "Mono stack",
							detail: (
								<Code>
									Geist Mono, Symbols Nerd Font Mono, Noto Sans Mono Variable, Noto Sans Mono CJK
									SC, ui-monospace
								</Code>
							),
						},
						{
							term: "Fallbacks",
							detail:
								"Vietnamese, Cyrillic, Greek and Devanagari load as unicode-range subsets of Noto Sans only when a page uses them. CJK, Thai, Arabic and Hebrew fall back to the system's Noto families.",
						},
						{
							term: "Nerd Font icons",
							detail: (
								<>
									Symbols Nerd Font Mono (MIT, in <Code>public/fonts/</Code>) loads only when a
									private-use glyph appears, for agent output and logs.
								</>
							),
						},
						{
							term: "Serif",
							detail:
								"None. Emphasis comes from size, weight and shade, not from a different face and not from italics on headings.",
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="scale"
				title="Scale"
				description="Fluid display sizes shrink on a 390px screen. Headings get −0.03em tracking from 40px up; body copy keeps its natural spacing."
			>
				<Specimen>
					<ul className="divide-y">
						{scale.map((row) => (
							<li
								key={row.cls}
								className="grid gap-x-6 gap-y-1 px-5 py-4 md:grid-cols-[minmax(0,1fr)_16rem] md:items-baseline"
							>
								<p className={`${row.cls} font-semibold text-balance leading-tight`}>
									Needs you now
								</p>
								<div className="text-sm text-muted-foreground">
									<p className="font-mono tabular-nums text-foreground">
										{row.cls} <span className="text-muted-foreground">· {row.range}</span>
									</p>
									<p className="text-pretty">{row.use}</p>
								</div>
							</li>
						))}
						{body.map((row) => (
							<li
								key={row.cls}
								className="grid gap-x-6 gap-y-1 px-5 py-4 md:grid-cols-[minmax(0,1fr)_16rem] md:items-baseline"
							>
								<p
									className={`${row.cls} ${row.cls === "text-base" ? "" : "text-muted-foreground"} max-w-[68ch]`}
								>
									The release is waiting for your sign-off.
								</p>
								<p className="text-sm text-muted-foreground text-pretty">
									<span className="font-mono text-foreground">{row.cls}</span> · {row.text}
								</p>
							</li>
						))}
					</ul>
				</Specimen>
			</DocSection>

			<DocSection
				id="roles"
				title="Roles in the factory"
				description="What the app uses, so a mock or a new screen sits in the same family."
			>
				<FactList
					rows={[
						{ term: "Page title", detail: "36px / 600 / −0.03em / line 1.1" },
						{ term: "Display (hero, timer)", detail: "56 to 64px / 600 / −0.03em / line 1.05" },
						{ term: "Section heading", detail: "16px / 600, the count muted beside it" },
						{ term: "Row title", detail: "16px / 500" },
						{ term: "Description, meta, breadcrumb", detail: "14px / 400 / muted-foreground" },
						{ term: "Group label", detail: "12px / 500 / muted" },
					]}
				/>
			</DocSection>

			<DocSection id="rules" title="Rules">
				<FactList
					rows={[
						{
							term: "Weights",
							detail:
								"400 body, 500 for labels and buttons, 600 for titles. 700 and above are not used in the product.",
						},
						{
							term: "Case",
							detail: "Sentence case everywhere. No ALL-CAPS labels, no title-case buttons.",
						},
						{
							term: "Mono is for numbers",
							detail:
								"Times, prices, counts, IDs and digits compared in a column. Never for words or labels. Add tabular-nums where numbers line up.",
						},
						{
							term: "Reading column",
							detail:
								"Prose is capped at 68ch. Use text-pretty on sentences and text-balance on headings.",
						},
						{
							term: "Plain language",
							detail:
								'Say what happens. "Confirm and run", not "Submit". Say "checks", not "gates", where a client reads it.',
						},
					]}
				/>
				<DoDont>
					<Verdict
						kind="do"
						title="Rank with size and shade: a foreground value, a muted description under it."
					>
						<div className="rounded-lg border bg-card p-4">
							<p className="font-semibold">Preview is ready</p>
							<p className="text-sm text-muted-foreground">
								Open it, then confirm or ask for a change.
							</p>
						</div>
					</Verdict>
					<Verdict
						kind="dont"
						title="Capitals, mono words or a serif face to make something stand out."
					>
						<div className="rounded-lg border bg-card p-4">
							{/* design-check: allow deliberate misuse shown as a Don't */}
							<p className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
								PREVIEW READY
							</p>
							<p className="font-mono">open it</p>
						</div>
					</Verdict>
				</DoDont>
			</DocSection>

			<DocSection id="install" title="Use the fonts">
				<Prose>
					<p>
						With the npm package, import <Code>@cone-labs/design/fonts.css</Code>. Otherwise install{" "}
						<Code>geist</Code>, <Code>@fontsource-variable/noto-sans</Code> and{" "}
						<Code>@fontsource-variable/noto-sans-mono</Code>, then copy <Code>app/fonts.css</Code>{" "}
						from this repository. It declares the <Code>@font-face</Code> rules and the Nerd Font
						subset. The families are mapped to <Code>font-sans</Code> and <Code>font-mono</Code> in{" "}
						<Code>app/design-system.css</Code>.
					</p>
				</Prose>
			</DocSection>
		</DocPage>
	);
}
