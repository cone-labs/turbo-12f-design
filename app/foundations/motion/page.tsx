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
								"Layout that moves: a sidebar panel sliding toward the trailing edge on drill-in and back, a drawer, the conversation columns easing when the observer opens.",
						},
						{
							term: "Press",
							detail: "A pressed button scales to 0.97 over 150ms.",
						},
						{
							term: "Enter scale",
							detail:
								"Popovers and menus enter from 0.97, modals from 0.98, with opacity. Exits are shorter than enters.",
						},
						{
							term: <Code>--motion-ease-out</Code>,
							detail:
								"cubic-bezier(0.23, 1, 0.32, 1), the ease-out utility: every enter, exit and press. Movement across the screen uses --motion-ease-in-out (0.77, 0, 0.175, 1); sheets and drawers use --motion-ease-drawer (0.32, 0.72, 0, 1).",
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
				description="When the system asks for reduced motion, spatial and looping motion is not applied at all."
			>
				<FactList
					rows={[
						{
							term: "Opt in",
							detail: (
								<>
									Looping and spatial animations (<Code>kerb</Code>,{" "}
									<Code>animate-zoom-subtle</Code>, the skeleton pulse) are declared inside{" "}
									<Code>prefers-reduced-motion: no-preference</Code>, so reduced motion starts from
									the still state. Entering and leaving elements keep their fade but lose the slide
									and zoom, and smooth scrolling is turned off. There is no global duration
									override.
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
								"The kerb stripe stops running but stays visible; the spinner keeps its opacity pulse but nothing rotates. State is never carried by motion alone.",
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
