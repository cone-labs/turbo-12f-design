import { Inbox, Plug } from "lucide-react";
import type { Metadata } from "next";
import { DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";
import { Button } from "@/registry/cone-labs/button";
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@/registry/cone-labs/empty";

export const metadata: Metadata = {
	title: "Empty states",
	description: "One sentence, one button, no fake data.",
};

export default function Page() {
	return (
		<DocPage
			title="Empty states"
			description="An empty page tells a person what it is for and what to do next, in one sentence and one button. It never shows invented rows to look busy."
			eyebrow="Patterns"
		>
			<DocSection id="anatomy" title="One sentence, one button">
				<div className="grid gap-8 md:grid-cols-2">
					<Specimen caption="Nothing to do yet: the sentence says what appears here, the button creates the first one.">
						<Empty className="border-0">
							<EmptyHeader>
								<EmptyMedia variant="icon">
									<Inbox />
								</EmptyMedia>
								<EmptyTitle>No conversations yet</EmptyTitle>
								<EmptyDescription>
									Start one by telling the factory what you want built.
								</EmptyDescription>
							</EmptyHeader>
							<EmptyContent>
								<Button>Start a conversation</Button>
							</EmptyContent>
						</Empty>
					</Specimen>
					<Specimen caption="Blocked by setup: the sentence names the missing piece, the button fixes it.">
						<Empty className="border-0">
							<EmptyHeader>
								<EmptyMedia variant="icon">
									<Plug />
								</EmptyMedia>
								<EmptyTitle>No repository connected</EmptyTitle>
								<EmptyDescription>
									Connect a repository so the factory has somewhere to work.
								</EmptyDescription>
							</EmptyHeader>
							<EmptyContent>
								<Button>Connect a repository</Button>
							</EmptyContent>
						</Empty>
					</Specimen>
				</div>
				<DoDont>
					<Verdict kind="do" title="Plain words, the real next step, a verb on the button." />
					<Verdict
						kind="dont"
						title="Sample rows, placeholder names and filler text so the page looks lived in; or an apology."
					/>
				</DoDont>
			</DocSection>

			<DocSection id="rules" title="Rules">
				<FactList
					rows={[
						{
							term: "No fake data",
							detail:
								"Show only what exists. A mock UI draws from the spec's own words and numbers; invented brands, names, prices and photos are not allowed.",
						},
						{
							term: "Next action first",
							detail:
								"The button does what the sentence promises. If there is no action a person can take, say what will happen and when.",
						},
						{
							term: "No apologies",
							detail: '"Nothing here yet" is true. "Oops, sorry" adds nothing.',
						},
						{
							term: "Errors follow the same shape",
							detail:
								"What went wrong in one sentence, and the one button that fixes it or tries again.",
						},
						{
							term: "Loading is not empty",
							detail:
								"A skeleton appears only if the load takes longer than 350ms; a faster load shows no skeleton at all.",
						},
					]}
				/>
			</DocSection>
		</DocPage>
	);
}
