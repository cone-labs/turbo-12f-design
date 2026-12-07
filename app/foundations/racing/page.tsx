import { Check, Flag, Hand, OctagonAlert } from "lucide-react";
import type { Metadata } from "next";
import { Code, DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";
import { Button } from "@/registry/cone-labs/button";

export const metadata: Metadata = {
	title: "Racing cues",
	description: "Kerb, racing line, track dots and chequered: four track devices, one meaning each.",
};

const cues = [
	{
		cls: "kerb",
		meaning: "Needs a person now",
		detail:
			"A decision, a sign-off, a question waiting. The striped orchid edge, 3 to 4px, on the leading edge of the row.",
	},
	{
		cls: "kerb-danger",
		meaning: "A failed check needs action",
		detail:
			"The same stripe in danger red, running faster. Only for a failure someone must act on.",
	},
	{
		cls: "racing-line",
		meaning: "The path already driven",
		detail:
			"A gradient that ends at the current position. It is progress, and it always ends where you are.",
	},
	{
		cls: "track-dots",
		meaning: "Not reached yet",
		detail: "The dotted line between sectors that have not started.",
	},
	{
		cls: "chequered",
		meaning: "Finished",
		detail: "Merged, released, deployed. Subtle contrast, sits behind the text.",
	},
	{
		cls: "chequered-line",
		meaning: "Finished section strip",
		detail:
			"Two-row finish strip across the top of a Finished block. Higher contrast than chequered so it reads cleanly at 8px.",
	},
] as const;

const sectors = ["Ask", "Confirm", "Run", "Release"] as const;

export default function Page() {
	return (
		<DocPage
			title="Racing cues"
			description="The R1C2 mark reads as a racing livery, so a few track devices carry status in the product. Each means one thing and is used for that thing only. The copy stays plain; the motif is visual."
			eyebrow="Foundations"
		>
			<DocSection
				id="cues"
				title="One meaning each"
				description={
					<>
						They are Tailwind utilities defined in <Code>app/design-system.css</Code> and shipped in{" "}
						<Code>@cone-labs/design/styles.css</Code>. At most one or two appear on a screen.
					</>
				}
			>
				<Specimen>
					<ul className="divide-y">
						{cues.map((cue) => (
							<li
								key={cue.cls}
								className="grid gap-x-6 gap-y-3 px-5 py-4 md:grid-cols-[14rem_1fr] md:items-center"
							>
								<div className="flex flex-col gap-2">
									<Code>{cue.cls}</Code>
									{cue.cls === "kerb" || cue.cls === "kerb-danger" ? (
										<div className={`${cue.cls} h-3 w-full max-w-[12rem] rounded-sm`} />
									) : cue.cls === "racing-line" ? (
										<div className="racing-line h-1.5 w-full max-w-[12rem] rounded-full" />
									) : cue.cls === "track-dots" ? (
										<div className="track-dots h-1 w-full max-w-[12rem]" />
									) : cue.cls === "chequered-line" ? (
										<div className="chequered-line box-content h-2 w-full max-w-[12rem] rounded-xs border" />
									) : (
										<div className="chequered h-8 w-full max-w-[12rem] rounded-sm border" />
									)}
								</div>
								<div>
									<p className="font-medium">{cue.meaning}</p>
									<p className="text-sm text-muted-foreground text-pretty">{cue.detail}</p>
								</div>
							</li>
						))}
					</ul>
				</Specimen>
			</DocSection>

			<DocSection
				id="in-use"
				title="In use"
				description="Each device on the screen it belongs to. The words say the same thing; the cue is the second reading."
			>
				<div className="grid gap-8 lg:grid-cols-2">
					<Specimen caption="Kerb: the row that needs you has the striped edge and its action beside it.">
						<ul className="divide-y">
							<li className="relative flex items-center gap-3 py-4 ps-6 pe-4">
								<span className="kerb absolute inset-y-0 inset-s-0 w-1" aria-hidden />
								<Hand className="size-4 shrink-0" aria-hidden />
								<div className="min-w-0 flex-1">
									<p className="font-medium">Sign off the release</p>
									<p className="text-sm text-muted-foreground">Waiting on you</p>
								</div>
								<Button size="sm">Review and sign off</Button>
							</li>
							<li className="flex items-center gap-3 py-4 ps-6 pe-4 text-muted-foreground">
								<Flag className="size-4 shrink-0" aria-hidden />
								<p className="flex-1">Build is running</p>
							</li>
						</ul>
					</Specimen>
					<Specimen caption="Danger kerb: a failed check someone must act on, with the action beside it.">
						<div className="relative flex items-center gap-3 py-4 ps-6 pe-4">
							<span className="kerb-danger absolute inset-y-0 inset-s-0 w-1" aria-hidden />
							<OctagonAlert className="size-4 shrink-0 text-danger" aria-hidden />
							<div className="min-w-0 flex-1">
								<p className="font-medium text-danger">Check failed</p>
								<p className="text-sm text-muted-foreground">The tests did not pass</p>
							</div>
							<Button size="sm" variant="outline">
								See why
							</Button>
						</div>
					</Specimen>
					<Specimen
						className="lg:col-span-2"
						caption="Racing line and track dots: the path already driven ends at the current sector; the dotted line is what is ahead. A marker says you are here."
					>
						<div className="flex flex-col gap-3 p-5">
							<div className="relative h-3" aria-hidden>
								<span className="racing-line absolute inset-y-[3px] inset-s-0 w-[62.5%] rounded-full" />
								<span className="track-dots absolute inset-y-1 inset-e-0 inset-s-[62.5%]" />
								<span className="absolute top-1/2 inset-s-[62.5%] size-3 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground" />
							</div>
							<ol
								className="grid grid-cols-4"
								aria-label="Progress: Ask done, Confirm done, Run in progress, Release not started"
							>
								{sectors.map((name, i) => (
									<li key={name} className="flex flex-col pe-2">
										<span className="font-medium">{name}</span>
										<span className="flex items-center gap-1 text-sm text-muted-foreground">
											{i < 2 && (
												<>
													<Check className="size-3.5 text-success" aria-hidden />
													Done
												</>
											)}
											{i === 2 && "You are here"}
											{i === 3 && "Not started"}
										</span>
									</li>
								))}
							</ol>
						</div>
					</Specimen>
					<Specimen
						className="lg:col-span-2"
						caption="Chequered: a finished release rests on the low-contrast flag."
					>
						<div className="chequered flex items-center gap-3 px-5 py-5">
							<Flag className="size-4 shrink-0" aria-hidden />
							<p className="font-medium">Released</p>
							<p className="text-sm text-muted-foreground">Merged and deployed</p>
						</div>
					</Specimen>
				</div>
			</DocSection>

			<DocSection
				id="vocabulary"
				title="Vocabulary for metaphors"
				description="For illustrations and naming ideas inside the product. Never forced into copy: a client reads checks, not sectors."
			>
				<FactList
					rows={[
						{ term: "Track and sectors", detail: "Stages." },
						{ term: "Position marker", detail: "You are here." },
						{ term: "Pit stop", detail: "Paused, waiting on a human." },
						{ term: "Lights", detail: "Starting." },
						{ term: "Lap", detail: "An iteration or retry." },
						{ term: "Telemetry", detail: "Metrics and usage." },
						{ term: "Garage", detail: "Settings and configuration." },
						{ term: "Pit wall", detail: "The observer and approvals." },
					]}
				/>
				<DoDont>
					<Verdict
						kind="do"
						title="A kerb on the one row that needs a person, with its button right there."
					/>
					<Verdict
						kind="dont"
						title="A kerb as decoration on a heading, or chequered on something still in progress."
					/>
				</DoDont>
			</DocSection>

			<DocSection id="implementation" title="Implementation notes">
				<FactList
					rows={[
						{
							term: "Kerb geometry",
							detail:
								"Stripes run at the brand slant (-63.435deg). They are drawn in a 12x24px tile that repeats without seams at any size; the loop moves one tile height.",
						},
						{
							term: "Running",
							detail:
								"The stripes run downward for as long as the kerb is on screen. They stop while the pointer or keyboard focus is on the kerb or its row, and everywhere when the header's Pause animations button is on (WCAG 2.2.2).",
						},
						{
							term: "Reduced motion",
							detail: "The kerb does not run at all. The stripe stays.",
						},
						{
							term: "Colour",
							detail:
								"Kerb uses --primary, kerb-danger uses --danger, the line uses --primary, the dots use --plum-rule, chequered uses --foreground at 18%, chequered-line uses --foreground at 26%. All follow the theme.",
						},
					]}
				/>
			</DocSection>
		</DocPage>
	);
}
