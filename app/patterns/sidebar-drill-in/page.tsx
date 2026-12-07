import type { Metadata } from "next";
import { DrillDemo } from "@/components/demos/drill-demo";
import { Code, DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";

export const metadata: Metadata = {
	title: "Sidebar drill-in and back",
	description:
		"A row with a caret opens its own panel in place of the list; Back returns one step.",
};

export default function Page() {
	return (
		<DocPage
			title="Sidebar drill-in and back"
			description="The sidebar shows one level at a time. Going deeper replaces the list with that thing's own panel; Back returns. People always know which level they are on, and the list never grows into a tree."
			eyebrow="Patterns"
		>
			<DocSection
				id="demo"
				title="Try it"
				description="Open Conversations, then the current conversation, then Evidence. Use Back to climb out."
			>
				<Specimen>
					<DrillDemo />
				</Specimen>
			</DocSection>

			<DocSection id="rules" title="Rules">
				<FactList
					rows={[
						{
							term: 'A caret means "opens a panel"',
							detail:
								"A row with a caret drills in. A row without one navigates. Both are never the same row.",
						},
						{
							term: "Back is the first row",
							detail:
								"In every drilled panel, in the same place, with the same word. It goes up one level, not home.",
						},
						{
							term: "Title says where you are",
							detail: "The panel's title is the thing it is about; the page beside it matches.",
						},
						{
							term: "Slide with the depth",
							detail: (
								<>
									The stage moves toward the trailing edge when the level grows and back when it
									shrinks, on the spatial-default spring, and not at all with reduced motion. Each
									panel is a step deeper than its parent: list 0, then 1, 2, 3.
								</>
							),
						},
						{
							term: "Active row",
							detail: "A 2px orchid edge at the leading side; the fill stays plum-neutral.",
						},
						{
							term: "Needs-you counts",
							detail:
								"A count beside a row says how many things under it wait on a person. A row that cannot be opened keeps its place, greyed, and says why.",
						},
						{
							term: "Deep link lands inside",
							detail: (
								<>
									Opening a URL inside a conversation shows that conversation’s panel, derived from
									the path. <Code>Back</Code> still works.
								</>
							),
						},
						{
							term: "Collapsed to icons",
							detail:
								"A row becomes a square tile and the active one is filled. Drill-in is unavailable collapsed; expanding restores the panel.",
						},
					]}
				/>
				<DoDont>
					<Verdict
						kind="do"
						title="Back as the first row of every drilled panel, same word, one level up."
					/>
					<Verdict
						kind="dont"
						title="A nested tree that expands down the page, or a Back that jumps straight home."
					/>
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
