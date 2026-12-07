import { CheckCircle2, Hand } from "lucide-react";
import { Spinner } from "@/registry/cone-labs/spinner";
import type { Metadata } from "next";
import { DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";
import { Button } from "@/registry/cone-labs/button";

export const metadata: Metadata = {
	title: "Urgent first",
	description: "What needs a person comes first, then what is in progress, then what is done.",
};

function Group({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<div>
			<h3 className="px-5 pt-4 pb-1 text-sm font-semibold text-muted-foreground">{title}</h3>
			<ul className="divide-y">{children}</ul>
		</div>
	);
}

export default function Page() {
	return (
		<DocPage
			title="Urgent first"
			description="Order by who has to move next. Things waiting on a person are on top, with their action; what is in progress is next; what is finished sinks to the bottom as history."
			eyebrow="Patterns"
		>
			<DocSection
				id="order"
				title="Three bands"
				description="The kerb marks the top band. The finished band rests on the chequered flag. Nothing else needs decoration."
			>
				<Specimen>
					<div className="divide-y">
						<Group title="Needs you">
							<li className="relative flex flex-wrap items-center gap-3 py-3.5 ps-7 pe-5">
								<span className="kerb absolute inset-y-0 inset-s-0 w-1" aria-hidden />
								<Hand className="size-4 shrink-0" aria-hidden />
								<div className="min-w-0 flex-1">
									<p className="font-medium">Confirm the plan</p>
									<p className="text-sm text-muted-foreground">Nothing is built until you do</p>
								</div>
								<Button size="sm">Read and confirm</Button>
							</li>
						</Group>
						<Group title="In progress">
							<li className="flex items-center gap-3 py-3.5 ps-7 pe-5">
								{/* "Running" below already states it; the spinner stays silent. */}
								<Spinner
									size="size-4"
									className="shrink-0"
									role="presentation"
									aria-label={undefined}
									aria-hidden
								/>
								<div className="min-w-0 flex-1">
									<p className="font-medium">Build</p>
									<p className="text-sm text-muted-foreground">Running</p>
								</div>
							</li>
						</Group>
						<Group title="Done">
							<li className="chequered flex items-center gap-3 py-3.5 ps-7 pe-5">
								<CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden />
								<div className="min-w-0 flex-1">
									<p className="font-medium">Ask</p>
									<p className="text-sm text-muted-foreground">Done</p>
								</div>
							</li>
						</Group>
					</div>
				</Specimen>
			</DocSection>

			<DocSection id="rules" title="Rules">
				<FactList
					rows={[
						{
							term: "Order",
							detail: "Needs a person, then failures, then in progress, then done and history.",
						},
						{
							term: "Stable inside a band",
							detail: "Within a band, newest or most overdue first, and the same way every time.",
						},
						{
							term: "The kerb marks the top only",
							detail:
								"One kerb per row that needs a person. A page with five kerbs has no urgent row.",
						},
						{
							term: "Empty top band is good news",
							detail:
								"When nothing needs a person, say so in one line instead of showing an empty list.",
						},
					]}
				/>
				<DoDont>
					<Verdict kind="do" title="The decision someone must make is the first row they see." />
					<Verdict
						kind="dont"
						title="A chronological feed where the one blocked item is on page two."
					/>
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
