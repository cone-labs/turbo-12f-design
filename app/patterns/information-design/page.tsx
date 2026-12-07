import type { Metadata } from "next";
import { DoDont, DocPage, DocSection, FactList, Verdict } from "@/components/doc";

export const metadata: Metadata = {
	title: "Information design",
	description: "How the factory shows numbers, status and detail, learned from Vercel's dashboard.",
};

export default function Page() {
	return (
		<DocPage
			title="Information design"
			description="How the factory shows numbers, status and detail. Taken from Vercel's dashboard and the Geist pages: about what is shown, not about Vercel's look."
			eyebrow="Patterns"
		>
			<DocSection id="cards" title="Cards and numbers">
				<FactList
					rows={[
						{
							term: "Card title: one or two nouns",
							detail:
								'No sentence, no verb. A muted count or time range may sit beside it ("Parts 4/10 merged"). A chevron at the trailing edge opens the detail; no "View details" link.',
						},
						{
							term: "Big number, small label",
							detail:
								'The value is large and semibold, the label small and muted above it, a muted line under it for context ("96 sessions"). Never a number inside a sentence.',
						},
						{
							term: "Measure tabs",
							detail:
								"A row of equal cells edge to edge, split by hairlines. Picking a cell underlines it and switches what is shown under it.",
						},
						{
							term: "Ranked lists use a bar behind the row",
							detail: "Label at the start, value at the end, a faint bar whose width is the share.",
						},
						{
							term: "Tables",
							detail:
								'Numbers end-aligned in tabular figures; unknown is "–". Ids and paths in mono. Headers are real <th> cells and stay in view while the table scrolls; a narrow container stacks each row under its labels.',
						},
					]}
				/>
				<DoDont>
					<Verdict kind="do" title="Parts 4/10 merged, with a chevron to the parts page." />
					<Verdict
						kind="dont"
						title='"Here you can see that 4 of your 10 parts have been merged."'
					/>
				</DoDont>
			</DocSection>

			<DocSection id="status" title="Status and empty states">
				<FactList
					rows={[
						{
							term: "Status is a dot and a word",
							detail:
								"A tinted pill only for something that needs attention. The word is what a screen reader and a forced-colours reader get; the dot is never alone.",
						},
						{
							term: "Only moving states move",
							detail:
								"Running pulses; done, stopped and waiting are still. Under reduced motion the spinner keeps its opacity pulse; nothing rotates or moves.",
						},
						{
							term: "Empty state: one icon and one line",
							detail: 'Positive when it can be ("Nothing is blocking."). No empty table.',
						},
					]}
				/>
			</DocSection>

			<DocSection id="detail" title="Detail on demand">
				<FactList
					rows={[
						{
							term: "Tooltips explain why or the limit",
							detail:
								"Not the label. They open on hover and focus after one shared delay (400ms), close on Escape and sit on a help cursor. A touch reader never sees a hover, so nothing needed to act lives only in a tooltip.",
						},
						{
							term: "Show, don't tell",
							detail:
								"No paragraph explaining a chart; the legend, the colour and the label carry it. An info button (a toggletip that also opens on click) is for the rare number that needs a sentence.",
						},
						{
							term: "Secondary detail waits for hover or click",
							detail:
								"At most two visible controls per row. What appears on row hover also appears on keyboard focus, and stays visible on devices without hover.",
						},
					]}
				/>
				<DoDont>
					<Verdict
						kind="do"
						title="A row action that shows on hover, on focus, and always on a phone."
					/>
					<Verdict kind="dont" title="A tooltip that repeats the button's own label." />
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
