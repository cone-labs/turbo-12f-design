import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";
import { Button } from "@/registry/cone-labs/button";

export const metadata: Metadata = {
	title: "Action next to info",
	description:
		"Every status, warning or number has the action that resolves it beside it, or is plainly informational.",
};

export default function Page() {
	return (
		<DocPage
			title="Action next to info"
			description="If a fact can be acted on, the button that acts on it sits right beside it. If it cannot, it is plain information and has no button, no hover state and no arrow."
			eyebrow="Patterns"
		>
			<DocSection
				id="examples"
				title="Beside, not elsewhere"
				description="A person should never read a warning and then hunt for where to fix it."
			>
				<DoDont>
					<Verdict kind="do" title="The warning and its action share a row.">
						<Specimen>
							<div className="flex flex-wrap items-center gap-3 px-4 py-3">
								<AlertTriangle className="size-4 shrink-0 text-warning" aria-hidden />
								<div className="min-w-0 flex-1">
									<p className="font-medium text-warning">Connection expired</p>
									<p className="text-sm text-muted-foreground">
										Runs cannot start until you reconnect.
									</p>
								</div>
								<Button size="sm" variant="outline">
									Reconnect
								</Button>
							</div>
						</Specimen>
					</Verdict>
					<Verdict
						kind="dont"
						title="A warning in one corner and the fix in a settings page three clicks away."
					>
						<Specimen>
							<div className="flex flex-wrap items-center gap-3 px-4 py-3">
								<AlertTriangle className="size-4 shrink-0 text-warning" aria-hidden />
								<div className="min-w-0 flex-1">
									<p className="font-medium text-warning">Connection expired</p>
									<p className="text-sm text-muted-foreground">See settings for details.</p>
								</div>
							</div>
						</Specimen>
					</Verdict>
				</DoDont>
				<DoDont>
					<Verdict kind="do" title="Plain information stays plain.">
						<Specimen>
							<div className="flex items-center gap-3 px-4 py-3">
								<CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden />
								<p className="text-sm">
									<span className="font-medium">All checks passed.</span>{" "}
									<span className="text-muted-foreground">Nothing to do.</span>
								</p>
							</div>
						</Specimen>
					</Verdict>
					<Verdict kind="dont" title="A button that does nothing new, only to fill the row.">
						<Specimen>
							<div className="flex flex-wrap items-center gap-3 px-4 py-3">
								<CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden />
								<p className="flex-1 text-sm font-medium">All checks passed.</p>
								<Button size="sm" variant="outline">
									View
								</Button>
							</div>
						</Specimen>
					</Verdict>
				</DoDont>
			</DocSection>

			<DocSection id="rules" title="Rules">
				<FactList
					rows={[
						{
							term: "Buttons say what happens",
							detail: '"Reconnect", "Review and sign off", "See why". Not "Submit", "OK" or "Go".',
						},
						{
							term: "One main action",
							detail:
								"One orchid button per screen. The others are outline or ghost, and sit beside their own fact.",
						},
						{
							term: "Numbers earn a next step",
							detail:
								"A count of things waiting links to those things. A total that nothing can change is just text.",
						},
						{
							term: "Say it twice, in different ways",
							detail: "Colour, icon and word together. The word carries the meaning.",
						},
					]}
				/>
			</DocSection>
		</DocPage>
	);
}
