import type { Metadata } from "next";
import { MotionDemo } from "@/components/demos/motion-demo";
import { Code, DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";

export const metadata: Metadata = {
	title: "Motion",
	description: "Two durations, no decoration, reduced motion always respected.",
};

export default function Page() {
	return (
		<DocPage
			title="Motion"
			description="Motion explains a change: where something went, what opened, what is working. It never decorates, and it stops when a person asks it to."
			eyebrow="Foundations"
		>
			<DocSection
				id="durations"
				title="Two durations"
				description="150ms for feedback, 250ms for movement. Ease out; nothing bounces."
			>
				<Specimen>
					<MotionDemo />
				</Specimen>
				<FactList
					rows={[
						{
							term: <Code>transitionFastMs 150</Code>,
							detail: "Colour, opacity and border changes on hover, focus and press.",
						},
						{
							term: <Code>transitionNormalMs 250</Code>,
							detail:
								"Layout that moves: a sidebar panel sliding toward the right on drill-in and back, a drawer, the conversation columns easing (200ms) when the observer opens.",
						},
						{
							term: "Loops",
							detail:
								"Only for work in progress: a spinner, a pulsing live dot, the kerb stripe running. A loop that means nothing is removed.",
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="reduced-motion"
				title="Reduced motion"
				description="When the system asks for reduced motion, every animation and transition drops to a single frame."
			>
				<FactList
					rows={[
						{
							term: "Global rule",
							detail: (
								<>
									In <Code>app/globals.css</Code>, <Code>prefers-reduced-motion: reduce</Code> sets
									animation and transition durations to 0.01ms and iterations to 1, and turns off
									smooth scrolling. Nothing needs to opt in.
								</>
							),
						},
						{
							term: "Per element",
							detail: (
								<>
									Add <Code>motion-reduce:transition-none</Code> or{" "}
									<Code>motion-reduce:animate-none</Code> on anything that moves layout, so the
									intent is visible in the markup.
								</>
							),
						},
						{
							term: "Meaning survives",
							detail:
								'The kerb stripe stops running but stays visible; a spinner stops but its word, "Working", remains. State is never carried by motion alone.',
						},
					]}
				/>
				<DoDont>
					<Verdict
						kind="do"
						title="Move only what changed, for 150 to 250ms, and respect the system setting."
					/>
					<Verdict
						kind="dont"
						title="Parallax, confetti, glows, bouncing icons, or an animation that must finish before the next click."
					/>
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
