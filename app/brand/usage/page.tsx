import type { Metadata } from "next";
import { BrandMark, TURBO_MARK_PATH } from "@/components/brand-mark";
import { Code, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
	title: "Naming and usage",
	description: "How to write the name, how much room the mark needs, and what never to do to it.",
};

function Misuse({
	title,
	children,
	onLight = false,
}: {
	title: string;
	children: React.ReactNode;
	onLight?: boolean;
}) {
	return (
		<li className="flex flex-col gap-2">
			<div
				className={cn(
					"flex h-28 items-center justify-center overflow-hidden rounded-lg border",
					onLight ? "bg-white" : "dark bg-background",
				)}
			>
				{children}
			</div>
			<Verdict kind="dont" title={title} />
		</li>
	);
}

export default function Page() {
	return (
		<DocPage
			title="Naming and usage"
			description="Say the name one way, give the mark room, and keep it flat."
			eyebrow="Brand"
		>
			<DocSection id="naming" title="Writing the name">
				<div className="grid gap-8 md:grid-cols-2">
					<Verdict kind="do" title="turbo-12f">
						<p className="text-sm text-muted-foreground">
							Lowercase, hyphenated, semibold in the UI. &quot;turbo-12f runs the checks.&quot; Even
							at the start of a sentence, in a heading or on a button.
						</p>
					</Verdict>
					<Verdict kind="dont" title="Turbo-12F, TURBO-12F, turbo12f, Turbo 12f, T12">
						<p className="text-sm text-muted-foreground">
							Capitalising it, dropping the hyphen or shortening it. The CLI is <Code>t12</Code> and
							only the CLI.
						</p>
					</Verdict>
				</div>
			</DocSection>

			<DocSection
				id="safety-area"
				title="Safety area"
				description="Keep at least 25% of the mark's height free on every side. Nothing enters it: no text, edge, image or other logo."
			>
				<Specimen caption="The dashed line is the safety area. The mark is drawn at 48px high, so the area is 12px on each side.">
					<div className="flex items-center justify-center dark bg-background p-8">
						<div
							className="relative p-3"
							style={{ outline: "1px dashed var(--plum-rule)", outlineOffset: 0 }}
						>
							<BrandMark className="h-12" title="turbo-12f mark" />
							<span className="absolute -top-0 left-1/2 -translate-x-1/2 -translate-y-full pb-1 font-mono text-xs tabular-nums text-muted-foreground">
								12px
							</span>
						</div>
					</div>
				</Specimen>
				<FactList
					rows={[
						{
							term: "Contour",
							detail:
								"Use the tight mark (240 × 120) for layout and the square mark (128 × 128) where a square slot is needed.",
						},
						{
							term: "Stroked mark",
							detail:
								"For outlined or stroked marks at 2px or heavier, use the zero-overlap contour so the two halves do not merge.",
						},
						{
							term: "Small sizes",
							detail:
								"The app icon is drawn to stay legible at 64, 32 and 16px; use the 32px favicon file for tabs and the smallest slots.",
						},
						{
							term: "Lockup",
							detail:
								"In the logotype the mark comes first, then the name; the gap is the one drawn in the file. Do not re-set it.",
						},
					]}
				/>
			</DocSection>

			<DocSection id="usage" title="Usage">
				<FactList
					rows={[
						{
							term: "Dark backgrounds",
							detail: "White symbol or logotype; orchid (#FF96FF) on obsidian for a brand moment.",
						},
						{
							term: "Light backgrounds",
							detail:
								"Ink symbol or logotype. In the product the mark follows --primary, which is the deeper orchid #9E219E on light.",
						},
						{
							term: "Orchid",
							detail:
								"On obsidian only. #FF96FF has 10.6:1 against #0C0C0C and is too light for white.",
						},
						{
							term: "Flat",
							detail: "One solid colour. No gradient, shadow, glow, outline or texture.",
						},
						{
							term: "Photos and busy art",
							detail:
								"Place it on a calm area, or on an obsidian or white panel. Never across detail.",
						},
						{
							term: "Where it lives",
							detail:
								"Top bar (mark and name), favicon, app icon, the footer wordmark. Do not repeat the mark as decoration.",
						},
					]}
				/>
			</DocSection>

			<DocSection id="misuse" title="Misuse">
				<ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					<Misuse title="Do not stretch or squash it.">
						<BrandMark className="h-10 w-28 scale-x-125" fillClass="fill-foreground" title={null} />
					</Misuse>
					<Misuse title="Do not rotate or skew it.">
						<BrandMark className="h-12 rotate-[18deg]" fillClass="fill-foreground" title={null} />
					</Misuse>
					<Misuse title="Do not add gradients or drop shadows.">
						<svg
							viewBox="0 0 240 120"
							className="h-12 drop-shadow-[0_6px_6px_rgba(255,150,255,0.6)]"
							aria-hidden
						>
							<defs>
								<linearGradient id="misuse-gradient" x1="0" x2="1" y1="0" y2="1">
									<stop offset="0" stopColor="#ff96ff" />
									<stop offset="1" stopColor="#60a5fa" />
								</linearGradient>
							</defs>
							<path d={TURBO_MARK_PATH} fill="url(#misuse-gradient)" />
						</svg>
					</Misuse>
					<Misuse title="Do not use orchid on a light background." onLight>
						<BrandMark className="h-12" fillClass="fill-[#ff96ff]" title={null} />
					</Misuse>
					<Misuse title="Do not recolour it outside the palette.">
						<BrandMark className="h-12" fillClass="fill-[#facc15]" title={null} />
					</Misuse>
					<Misuse title="Do not set the name in capitals or with wide letter-spacing.">
						<p className="font-mono text-2xl tracking-widest text-foreground">TURBO-12F</p>
					</Misuse>
				</ul>
			</DocSection>
		</DocPage>
	);
}
