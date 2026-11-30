import type { Metadata } from "next";
import { SimpleDetailedDemo } from "@/components/demos/simple-detailed-demo";
import { DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";

export const metadata: Metadata = {
	title: "Simple and Detailed",
	description: "Show what a person needs to decide in Simple; keep the rest one switch away.",
};

export default function Page() {
	return (
		<DocPage
			title="Simple and Detailed"
			description="A page answers three questions in order: where am I, what needs me now, what happens next. Simple shows only that. Detailed adds what a builder wants."
			eyebrow="Patterns"
		>
			<DocSection
				id="demo"
				title="One page, two depths"
				description="Same facts and the same main action. Detailed adds the per-check rows and the commit."
			>
				<Specimen>
					<SimpleDetailedDemo />
				</Specimen>
			</DocSection>

			<DocSection id="rules" title="Rules">
				<FactList
					rows={[
						{
							term: "Simple is the default",
							detail:
								"It shows only what someone needs to decide or act. A client sees Simple and never has to ask for it.",
						},
						{
							term: "Detailed lives behind a switch",
							detail:
								"A view switch at the page level, or a collapsible section for one block. Not a separate page nobody finds.",
						},
						{
							term: "Never the same fact twice",
							detail: "A status shown in the header is not repeated in a card below it.",
						},
						{
							term: "The action does not move",
							detail: "The main button is in the same place in both views.",
						},
						{
							term: "Plain words in Simple",
							detail: '"Checks", not "gates". Jargon belongs to Detailed.',
						},
					]}
				/>
				<DoDont>
					<Verdict
						kind="do"
						title="Hide the per-check table, hashes and timings until Detailed is chosen."
					/>
					<Verdict
						kind="dont"
						title="Put everything on the page and let a client find the one button themselves."
					/>
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
