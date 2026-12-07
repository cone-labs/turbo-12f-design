import { AlertTriangle, CheckCircle2, Download, Info, OctagonAlert } from "lucide-react";
import type { Metadata } from "next";
import { CopyChip } from "@/components/copy-chip";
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
import { ForesightLink as Link } from "@/components/link";
import { contrast, isHex } from "@/lib/contrast";
import { cn } from "@/lib/utils";
import { Badge } from "@/registry/cone-labs/badge";
import { Button } from "@/registry/cone-labs/button";
import tokens from "@/public/tokens/tokens.json";

export const metadata: Metadata = {
	title: "Colour",
	description: "Obsidian, plum and electric orchid: the turbo-12f palette in dark and light.",
};

type Mode = keyof typeof tokens.color;
type TokenKey = keyof typeof tokens.color.dark;

const value = (mode: Mode, key: TokenKey): string => tokens.color[mode][key].$value;

interface Row {
	key: TokenKey;
	css: string;
	role: string;
	/** Grounds the token is measured on; the worst ratio is shown. */
	against?: Array<TokenKey>;
	/** 4.5 for text (WCAG 1.4.3), 3 for control edges and the scrollbar thumb (WCAG 1.4.11). */
	floor?: number;
}

const surfaces: Array<TokenKey> = ["background", "card", "muted"];

const groups: Array<{ title: string; description: string; rows: Array<Row> }> = [
	{
		title: "Surfaces",
		description: "Plum-tinted neutrals. Each step up is one level of elevation.",
		rows: [
			{ key: "background", css: "--background", role: "Page canvas" },
			{ key: "card", css: "--card", role: "Panels, sidebar, code blocks" },
			{ key: "popover", css: "--popover", role: "Menus, dialogs, overlays" },
			{ key: "muted", css: "--muted", role: "Inset wells, inline code chips" },
			{ key: "secondary", css: "--secondary", role: "Secondary controls" },
		],
	},
	{
		title: "Text",
		description: "Two shades carry the hierarchy. Weight and size do the rest.",
		rows: [
			{
				key: "foreground",
				css: "--foreground",
				role: "Headings, labels, values",
				against: surfaces,
				floor: 4.5,
			},
			{
				key: "mutedForeground",
				css: "--muted-foreground",
				role: "Body prose, descriptions, metadata",
				against: surfaces,
				floor: 4.5,
			},
		],
	},
	{
		title: "Lines",
		description:
			"Hairlines are decoration between rows. Anything a person operates gets an edge of at least 3:1.",
		rows: [
			{
				key: "border",
				css: "--border",
				role: "1px hairline between rows and sections, never the only edge of a control",
			},
			{
				key: "input",
				css: "--input",
				role: "Edge of inputs, selects, checkboxes and switches",
				against: surfaces,
				floor: 3,
			},
			{
				key: "scrollbarThumb",
				css: "--scrollbar-thumb",
				role: "Scrollbar thumb on a transparent track",
				against: surfaces,
				floor: 3,
			},
			{
				key: "plumRule",
				css: "--plum-rule",
				role: "Dashed page divider, 10px footer trim",
			},
		],
	},
	{
		title: "Orchid",
		description: "The brand colour. Rare on purpose.",
		rows: [
			{
				key: "primary",
				css: "--primary",
				role: "The one main button, links, active indicator, the mark",
				against: surfaces,
				floor: 4.5,
			},
			{
				key: "primaryForeground",
				css: "--primary-foreground",
				role: "Ink on orchid fills",
				against: ["primary"],
				floor: 4.5,
			},
			{ key: "accent", css: "--accent", role: "Hover and selection tint" },
		],
	},
	{
		title: "Status",
		description: "Colour plus icon plus word, never colour alone.",
		rows: [
			{
				key: "info",
				css: "--info",
				role: "Running, inspecting, network boundary",
				against: surfaces,
				floor: 4.5,
			},
			{
				key: "success",
				css: "--success",
				role: "Checks passed, verified merges",
				against: surfaces,
				floor: 4.5,
			},
			{
				key: "warning",
				css: "--warning",
				role: "Paused, needs a decision, waiting to retry: slows work down",
				against: surfaces,
				floor: 4.5,
			},
			{
				key: "danger",
				css: "--danger",
				role: "Act now: blocked checks, failures, destructive actions",
				against: surfaces,
				floor: 4.5,
			},
		],
	},
];

function Swatch({ mode, token }: { mode: Mode; token: TokenKey }) {
	const hex = value(mode, token);
	return (
		<div className="flex items-center gap-2 min-w-0">
			<span
				className="size-8 shrink-0 rounded-md border"
				style={{ backgroundColor: hex }}
				aria-hidden
			/>
			<CopyChip value={hex} label={hex} />
		</div>
	);
}

function worstRatio(fg: string, grounds: Array<string>): number | null {
	const ratios = grounds.flatMap((bg) => (isHex(bg) ? [contrast(fg, bg)] : []));
	return isHex(fg) && ratios.length > 0 ? Math.min(...ratios) : null;
}

function Measure({ ratio, floor }: { ratio: number | null; floor: number }) {
	if (ratio === null) {
		return <span className="text-muted-foreground">–</span>;
	}
	return (
		<span className="font-mono tabular-nums">
			{ratio.toFixed(1)}:1{" "}
			<span className="font-sans text-muted-foreground">
				{ratio >= floor ? (floor === 3 ? "3:1" : "AA") : "fails"}
			</span>
		</span>
	);
}

function Ratio({ mode, row }: { mode: Mode; row: Row }) {
	if (!row.against || !row.floor) {
		return <span className="text-muted-foreground">–</span>;
	}
	const ratio = worstRatio(
		value(mode, row.key),
		row.against.map((bg) => value(mode, bg)),
	);
	return <Measure ratio={ratio} floor={row.floor} />;
}

const members = [
	{ key: "po", name: "Product Owner" },
	{ key: "lead", name: "Tech Lead" },
	{ key: "dev", name: "Developer" },
	{ key: "qa", name: "QA" },
	{ key: "ops", name: "DevOps" },
] as const;

const statuses = [
	{ name: "info", Icon: Info, word: "Running", className: "text-info" },
	{ name: "success", Icon: CheckCircle2, word: "Checks passed", className: "text-success" },
	{ name: "warning", Icon: AlertTriangle, word: "Needs a decision", className: "text-warning" },
	{ name: "danger", Icon: OctagonAlert, word: "Check failed", className: "text-danger" },
] as const;

const downloads = [
	{
		name: "tokens.css",
		note: "Tailwind v4 / shadcn variables, light and dark",
		href: "/tokens/tokens.css",
	},
	{
		name: "tokens.json",
		note: "W3C design tokens, the single source",
		href: "/tokens/tokens.json",
	},
	{ name: "tokens.ts", note: "Typed palette for TypeScript", href: "/tokens/tokens.ts" },
	{ name: "tokens.go", note: "TrueColor and ANSI 256 for the CLI", href: "/tokens/tokens.go" },
];

export default function Page() {
	return (
		<DocPage
			title="Colour"
			description="Obsidian, plum and electric orchid. Light is :root and .dark switches to the dark palette; this site follows the system setting. Both use the same plum-tinted neutrals, with a deeper orchid in light, so contrast never drops below AA."
			eyebrow="Foundations"
		>
			<DocSection
				id="orchid"
				title="Orchid is for four things"
				description="Everything around it stays neutral obsidian and plum, so a person's eye goes to what they can act on."
			>
				<div className="grid gap-8 md:grid-cols-[1fr_1fr]">
					<Specimen caption="The primary button, a link and the active nav item are orchid. The badge, the hairlines and the card are not.">
						<div className="flex flex-col gap-4 p-6">
							<div className="flex flex-wrap items-center gap-3">
								<Button>Confirm and run</Button>
								<Button variant="outline">Not now</Button>
								<Badge variant="outline">Draft</Badge>
							</div>
							<p className="text-sm text-muted-foreground">
								Read the{" "}
								<a href="#orchid" className="text-primary underline underline-offset-3">
									plan
								</a>{" "}
								before you confirm.
							</p>
							<nav aria-label="Example" className="flex gap-4 border-b text-sm">
								<span className="border-b-2 border-primary pb-2 font-medium">Overview</span>
								<span className="pb-2 text-muted-foreground">Evidence</span>
								<span className="pb-2 text-muted-foreground">Settings</span>
							</nav>
						</div>
					</Specimen>
					<Prose>
						<ol>
							<li>
								The <strong>one</strong> main button on a screen (<Code>--primary</Code>).
							</li>
							<li>Links.</li>
							<li>The active indicator: nav underline, the 2px edge of the active sidebar row.</li>
							<li>The R1C2 brand mark.</li>
						</ol>
						<p className="text-muted-foreground">
							Nothing else is orchid: not icons, headings, charts’ first series by default, badges
							or decoration.
						</p>
					</Prose>
				</div>
				<DoDont>
					<Verdict
						kind="do"
						title="One orchid button per screen; every other action is outline or ghost."
					/>
					<Verdict
						kind="dont"
						title="Orchid headings, orchid icons, orchid badges or an orchid card background."
					/>
				</DoDont>
			</DocSection>

			<DocSection
				id="tokens"
				title="Tokens"
				description={
					<>
						Both polarities side by side. Use the CSS variable, never the hex, in components. Click
						a value to copy it.
					</>
				}
			>
				<div className="flex flex-col gap-10">
					{groups.map((group) => (
						<div key={group.title} className="flex flex-col gap-3 min-w-0">
							<div>
								<h3 className="font-semibold">{group.title}</h3>
								<p className="text-sm text-muted-foreground">{group.description}</p>
							</div>
							<div
								role="region"
								aria-label={`${group.title} colour tokens`}
								// biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-scrollable table region
								tabIndex={0}
								className="relative scroll-fade-x"
							>
								<table className="w-full min-w-[72rem] table-fixed text-sm">
									<colgroup>
										<col className="w-[13rem]" />
										<col className="w-[15rem]" />
										<col className="w-[15rem]" />
										<col className="w-[11rem]" />
										<col />
									</colgroup>
									<thead>
										<tr className="border-y text-start text-muted-foreground">
											<th scope="col" className="py-2 pe-4 font-medium">
												Token
											</th>
											<th scope="col" className="py-2 pe-4 font-medium">
												Dark
											</th>
											<th scope="col" className="py-2 pe-4 font-medium">
												Light
											</th>
											<th scope="col" className="py-2 pe-4 font-medium">
												Worst contrast dark / light
											</th>
											<th scope="col" className="py-2 font-medium">
												Role
											</th>
										</tr>
									</thead>
									<tbody className="divide-y border-b align-middle">
										{group.rows.map((row) => (
											<tr key={row.key}>
												<td className="py-3 pe-4">
													<CopyChip value={`var(${row.css})`} label={row.css} />
												</td>
												<td className="py-3 pe-4">
													<Swatch mode="dark" token={row.key} />
												</td>
												<td className="py-3 pe-4">
													<Swatch mode="light" token={row.key} />
												</td>
												<td className="py-3 pe-4 whitespace-nowrap">
													<Ratio mode="dark" row={row} /> / <Ratio mode="light" row={row} />
												</td>
												<td className="py-3 text-muted-foreground text-pretty">{row.role}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</div>
					))}
				</div>
			</DocSection>

			<DocSection
				id="status"
				title="Status colours"
				description="Four states, each with an icon and a word. The word carries the meaning; the colour is a second cue."
			>
				<Specimen>
					<ul className="divide-y">
						{statuses.map(({ name, Icon, word, className }) => (
							<li key={name} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3">
								<Icon className={cn("size-4 shrink-0", className)} aria-hidden />
								<span className={cn("font-medium", className)}>{word}</span>
								<span className="ms-auto">
									<CopyChip value={`var(--${name})`} label={`--${name}`} />
								</span>
							</li>
						))}
					</ul>
				</Specimen>
				<DoDont>
					<Verdict kind="do" title="Say it in words next to the colour: failed, passed, paused." />
					<Verdict
						kind="dont"
						title="A bare red or green dot that someone with colour-blindness cannot read."
					/>
				</DoDont>
			</DocSection>

			<DocSection
				id="members"
				title="Team members"
				description="One hue per member of the team, kept clear of the status colours. Always beside the member's name, never alone."
			>
				<ul className="flex flex-col divide-y border-y">
					{members.map(({ key, name }) => (
						<li key={key} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
							<span
								className="h-4 w-1 shrink-0 rounded-full"
								style={{ backgroundColor: `var(--role-${key})` }}
								aria-hidden
							/>
							<span className="font-medium" style={{ color: `var(--role-${key})` }}>
								{name}
							</span>
							<CopyChip value={`var(--role-${key})`} label={`--role-${key}`} />
							<span className="ms-auto text-sm">
								{(["dark", "light"] as const).map((mode, i) => (
									<span key={mode}>
										{i > 0 && " / "}
										<Measure
											ratio={worstRatio(
												tokens.role[mode][key].$value,
												surfaces.map((bg) => value(mode, bg)),
											)}
											floor={4.5}
										/>
									</span>
								))}
							</span>
						</li>
					))}
				</ul>
			</DocSection>

			<DocSection
				id="preferences"
				title="Contrast, forced colours and tints"
				description="The reader's own settings are handled once, in tokens.css, so no component has to."
			>
				<FactList
					rows={[
						{
							term: "Measured floors",
							detail:
								"Text and status words reach 4.5:1 on background, card and muted. Control edges, focus rings, icons and the scrollbar thumb reach 3:1. A new colour lands with its ratio.",
						},
						{
							term: "More contrast",
							detail:
								"Under prefers-contrast: more, hairlines and the plum rule take the --input edge and the scrollbar thumb takes the text colour.",
						},
						{
							term: "Forced colours",
							detail:
								"Under forced-colors: active, edges become CanvasText and the focus ring Highlight. Gradients vanish there, so every racing cue sits beside a word.",
						},
						{
							term: "Tints and shades",
							detail:
								"Use an existing token first. A derived one is color-mix(in oklab, var(--token), white or black N%), never in oklch with a neutral and never a hand-edited lightness channel.",
						},
						{
							term: "Native controls",
							detail:
								"tokens.css sets color-scheme beside the colours, accent-color to orchid and scrollbar-color to the thumb, so checkboxes, pickers and scrollbars follow the theme.",
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="charts"
				title="Charts and diagrams"
				description="Five chart colours in a fixed order. Orchid leads only where the series is the product's own number."
			>
				<Specimen>
					<div className="flex flex-col gap-3 p-5">
						{[1, 2, 3, 4, 5].map((n) => (
							<div key={n} className="flex items-center gap-3">
								<CopyChip
									value={`var(--chart-${n})`}
									label={`--chart-${n}`}
									className="w-28 shrink-0"
								/>
								<div className="h-3 flex-1 rounded-full bg-muted">
									<div
										className="h-3 rounded-full"
										style={{ width: `${100 - n * 14}%`, backgroundColor: `var(--chart-${n})` }}
									/>
								</div>
							</div>
						))}
					</div>
				</Specimen>
				<Prose>
					<p>
						Diagram surfaces use the <Code>--diagram-*</Code> tokens (surface, grid, node, zone,
						edge and a status pair each for primary, info, success, warning and error). They live in
						the same file, so a flow canvas follows the theme with no extra work.
					</p>
				</Prose>
			</DocSection>

			<DocSection
				id="download"
				title="Download the tokens"
				description="One file defines the palette. Change a colour in tokens.json, then regenerate the others; never in a surface's own stylesheet."
			>
				<ul className="flex flex-col divide-y border-y">
					{downloads.map((file) => (
						<li key={file.name} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
							<div className="min-w-0 flex-1">
								<p className="font-mono text-sm font-medium">{file.name}</p>
								<p className="text-sm text-muted-foreground text-pretty">{file.note}</p>
							</div>
							<Button
								variant="outline"
								size="sm"
								nativeButton={false}
								render={
									<Link href={file.href} download>
										<Download aria-hidden />
										Download {file.name}
									</Link>
								}
							/>
						</li>
					))}
				</ul>
				<Prose>
					<p>
						In a Tailwind v4 project, import <Code>tokens.css</Code> after{" "}
						<Code>@import &quot;tailwindcss&quot;</Code> and map the variables with{" "}
						<Code>@theme inline</Code>, as this site does in <Code>app/design-system.css</Code>, or
						import <Code>@cone-labs/design/styles.css</Code>, which does both. Put{" "}
						<Code>class=&quot;dark&quot;</Code> on <Code>html</Code> for the dark palette;{" "}
						<Code>tokens.css</Code> sets the matching <Code>color-scheme</Code> itself.
					</p>
				</Prose>
			</DocSection>
		</DocPage>
	);
}
