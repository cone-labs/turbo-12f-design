import type { Metadata } from "next";
import { FooterWordmark } from "@/components/brand-mark";
import { CopyChip } from "@/components/copy-chip";
import { Code, DocPage, DocSection, FactList, Specimen } from "@/components/doc";

export const metadata: Metadata = {
	title: "Footer wordmark",
	description: "The outlined, full-width turbo-12f wordmark that closes a page.",
};

const snippet = `<div className="select-none" style={{ containerType: "inline-size" }} aria-hidden="true">
  <div className="flex items-start gap-[0.07em]" style={{ fontSize: "21.2cqw" }}>
    <p
      className="whitespace-nowrap font-semibold leading-[0.85] tracking-[-0.05em] text-background"
      style={{ WebkitTextStroke: "3px var(--plum-rule)", paintOrder: "stroke fill" }}
    >
      turbo-12f
    </p>
    <svg viewBox="0 0 240 120" className="mt-[0.06em] h-[0.3em] w-[0.6em] shrink-0" fill="none">
      <path
        d={TURBO_MARK_PATH}
        stroke="var(--plum-rule)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  </div>
</div>`;

export default function Page() {
	return (
		<DocPage
			title="Footer wordmark"
			description="The last thing on a page: the name as outlined, engraved letters that run the full width, with the mark after the f. It is decoration, so it is hidden from assistive tech and carries no link."
			eyebrow="Brand"
		>
			<DocSection id="live" title="Live">
				<Specimen caption="Live text, not an image: resize the window and it scales with its container. The same component closes every page of this site.">
					<div className="bg-background px-6 pt-10 pb-6 md:px-10">
						<FooterWordmark />
					</div>
					<div className="h-2.5 w-full bg-plum-rule" aria-hidden />
				</Specimen>
			</DocSection>

			<DocSection id="spec" title="Specification">
				<FactList
					rows={[
						{
							term: "Text",
							detail: (
								<>
									<Code>turbo-12f</Code>, lowercase, as live text so it stays crisp at any size,
									hidden with <Code>aria-hidden</Code>.
								</>
							),
						},
						{
							term: "Typeface",
							detail: "Geist Sans, semibold (600), the same face as the rest of the system.",
						},
						{
							term: "Tracking and leading",
							detail: "−0.05em tracking, line height 0.85, no wrapping.",
						},
						{
							term: "Outline",
							detail:
								"3px stroke in the plum rule (#543554 in dark, #B88FBC in light), painted under the fill (paint-order: stroke fill) so the letters keep their full shape. The fill is the page background, which makes the letters read as engraved.",
						},
						{
							term: "Mark",
							detail:
								"The tight R1C2 mark, outlined with a 1.5px non-scaling stroke in the same plum, never filled. It follows the f at 0.07em, 0.3em high and 0.6em wide, 0.06em down from the top.",
						},
						{
							term: "Size",
							detail:
								"21.2cqw: the font size is 21.2% of the container's inline size, so the word and mark span the full width at any screen size.",
						},
						{
							term: "Trim",
							detail: "A 10px plum bar (--plum-rule) closes the page under the footer.",
						},
						{
							term: "Where",
							detail:
								"Marketing, docs and this site. Not in the factory app, where the page ends at its content.",
						},
					]}
				/>
			</DocSection>

			<DocSection id="code" title="Code">
				<div className="flex flex-col gap-2">
					<div className="flex items-center justify-between gap-3">
						<p className="text-sm text-muted-foreground">
							From <Code>components/brand-mark.tsx</Code>; <Code>TURBO_MARK_PATH</Code> is exported
							from the same file.
						</p>
						<CopyChip value={snippet} label="Copy code" mono={false} />
					</div>
					<pre
						role="region"
						aria-label="Footer wordmark code"
						dir="ltr"
						// biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-scrollable code region
						tabIndex={0}
						className="scroll-fade-x rounded-lg border bg-card p-4 font-mono text-xs leading-relaxed"
					>
						<code>{snippet}</code>
					</pre>
				</div>
			</DocSection>
		</DocPage>
	);
}
