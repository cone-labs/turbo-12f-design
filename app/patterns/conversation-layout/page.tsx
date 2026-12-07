import type { Metadata } from "next";
import { ConversationLayoutDemo } from "@/components/demos/conversation-layout-demo";
import { Code, DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";

export const metadata: Metadata = {
	title: "Conversation layout",
	description:
		"A centred chat, one question at a time, and an observer drawer that never covers it.",
};

export default function Page() {
	return (
		<DocPage
			title="Conversation layout"
			description="The conversation is the product's main page. The chat sits in the middle at a readable width. The observer opens beside it, and nothing is covered."
			eyebrow="Patterns"
		>
			<DocSection
				id="frame"
				title="Two states of one frame"
				description="Resize your window below 56rem wide: the drawer no longer fits beside the chat, so the eye becomes a small chip above it and the observer opens as a sheet."
			>
				<Specimen>
					<ConversationLayoutDemo />
				</Specimen>
			</DocSection>

			<DocSection id="rules" title="Rules">
				<FactList
					rows={[
						{
							term: "Closed",
							detail:
								"The chat is 70% of the width, centred, with 15% either side. The observer's eye button docks at the top of the trailing side.",
						},
						{
							term: "Open",
							detail:
								"The chat moves fully to the leading side and shrinks. The drawer takes the trailing side, between 22 and 30rem (28% of the width). Nothing is covered.",
						},
						{
							term: "Easing",
							detail:
								"The columns move on the spatial-default spring, and not at all with reduced motion. The drawer keeps its width while the chat column reflows.",
						},
						{
							term: "Narrow containers",
							detail: (
								<>
									Below <Code>@4xl</Code> (56rem container width) the eye is a chip above the chat
									and the observer is a sheet. The frame measures its container, not the window.
								</>
							),
						},
						{
							term: "One question at a time",
							detail:
								"The factory asks a single question and waits. The answer is a button, a choice or a sentence; never a form of ten fields.",
						},
						{
							term: "Quiet stamps",
							detail:
								'After the factory\'s name, one muted mono line: when it replied and how long it took, for example "10:42 · took 1m 12s". Each part is left out when unknown.',
						},
						{
							term: "Prompt bar",
							detail: "Fixed at the bottom of the chat column, never full-bleed across the drawer.",
						},
					]}
				/>
				<DoDont>
					<Verdict kind="do" title="Push the chat aside for the drawer so both stay readable." />
					<Verdict
						kind="dont"
						title="Float the drawer over the chat or stretch the chat edge to edge."
					/>
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
