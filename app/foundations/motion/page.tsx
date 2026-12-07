import type { Metadata } from "next";
import { MotionDemo } from "@/components/demos/motion-demo";
import { Code, DoDont, DocPage, DocSection, FactList, Specimen, Verdict } from "@/components/doc";

export const metadata: Metadata = {
	title: "Motion",
	description:
		"Material 3 Expressive springs: spatial and effects, fast, default and slow. Reduced motion always respected.",
};

export default function Page() {
	return (
		<DocPage
			title="Motion"
			description="Motion explains a change: where something went, what opened, what is working. It follows Material 3 Expressive: springs instead of durations and curves, so a moving thing carries a little momentum and colour settles without a bounce."
			eyebrow="Foundations"
		>
			<DocSection
				id="springs"
				title="Six springs"
				description="Two families at three speeds. The family follows what changes; the speed follows how big the change is."
			>
				<Specimen>
					<MotionDemo />
				</Specimen>
				<FactList
					rows={[
						{
							term: <Code>spatial-fast</Code>,
							detail:
								"Damping 0.6, stiffness 800. Settles in 360ms with about 9% overshoot. Popovers, menus, selects, tooltips, hover cards, the checkbox mark and press feedback.",
						},
						{
							term: <Code>spatial-default</Code>,
							detail:
								"Damping 0.8, stiffness 380. Settles in 435ms, about 1.5% overshoot. Panels that travel with transform: sheets, drawers, dialogs, the tabs indicator, the accordion's slide.",
						},
						{
							term: <Code>spatial-slow</Code>,
							detail:
								"Damping 0.8, stiffness 200. Settles in 599ms, about 1.5% overshoot. Moves the size of the screen.",
						},
						{
							term: <Code>effects-fast</Code>,
							detail:
								"Damping 1, stiffness 3800. 150ms, no overshoot. Colour, opacity and border on hover, focus and press. Every transition without a spring utility uses it.",
						},
						{
							term: <Code>effects-default</Code>,
							detail:
								"Damping 1, stiffness 1600. 231ms. Overlays and content fading in or out, and anything that changes layout: the sidebar's width, accordion and collapsible height.",
						},
						{
							term: <Code>effects-slow</Code>,
							detail: "Damping 1, stiffness 800. 327ms. Large surfaces changing colour.",
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="use"
				title="Use a spring"
				description="Name the spring, never a duration or a curve: check:design rejects hand-picked durations, Tailwind easing classes and motion's ease arrays."
			>
				<FactList
					rows={[
						{
							term: "Layout",
							detail: (
								<>
									Width, height, position, margin and grid tracks re-lay out the page every frame.
									They take the effects spring of their speed, which settles sooner and never
									overshoots; spatial springs are for <Code>transform</Code> and{" "}
									<Code>opacity</Code>, which the browser composites off the main thread.
									check:design enforces it.
								</>
							),
						},
						{
							term: "CSS",
							detail: (
								<>
									<Code>transition-transform spring-spatial-fast</Code>. A <Code>spring-*</Code>{" "}
									utility sets the easing and the settle time for transitions and for{" "}
									<Code>animate-in</Code> and <Code>animate-out</Code>.
								</>
							),
						},
						{
							term: "motion/react",
							detail: (
								<>
									<Code>transition={'{spring("spatial-default", reduceMotion)}'}</Code> from{" "}
									<Code>lib/motion</Code>, with <Code>reduceMotion</Code> from{" "}
									<Code>useReducedMotion()</Code>.
								</>
							),
						},
						{
							term: "Tokens",
							detail: (
								<>
									<Code>--motion-spatial-fast</Code> is a <Code>linear()</Code> easing traced from
									the spring and <Code>--motion-spatial-fast-duration</Code> its settle time, one
									pair per spring, in <Code>tokens.css</Code>. The spring table in{" "}
									<Code>lib/motion.ts</Code> is the source; <Code>scripts/motion-tokens.ts</Code>{" "}
									writes the tokens and utilities from it.
								</>
							),
						},
						{
							term: "Outside this site",
							detail: (
								<>
									<Code>shadcn add @cone-labs/motion</Code> brings the tokens, the utilities and{" "}
									<Code>spring()</Code>; <Code>@cone-labs/design/styles.css</Code> includes them.
								</>
							),
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="loops"
				title="Loops and pausing"
				description="A loop only shows work in progress: a spinner, a pulsing live dot, the kerb running."
			>
				<FactList
					rows={[
						{
							term: "Kerb",
							detail:
								"The kerb stripe runs for as long as the row needs a person. It stops while the pointer or keyboard focus is on the kerb or its row.",
						},
						{
							term: "Pause animations",
							detail: (
								<>
									Anything that moves on its own for more than five seconds needs a way to pause it
									(WCAG 2.2.2). The pause button in the header sets{" "}
									<Code>data-motion=&quot;paused&quot;</Code> on <Code>html</Code> and remembers it.
									Apps add the same control with <Code>shadcn add @cone-labs/motion-pause</Code> and
									render <Code>motionPauseScript</Code> from <Code>lib/motion</Code> in{" "}
									<Code>head</Code>.
								</>
							),
						},
					]}
				/>
			</DocSection>

			<DocSection
				id="reduced-motion"
				title="Reduced motion"
				description="When the system asks for reduced motion, things still change state, but nothing travels or loops."
			>
				<FactList
					rows={[
						{
							term: "Springs",
							detail:
								"A spatial spring runs as the effects spring of its speed: no overshoot and a shorter settle. Effects springs are unchanged.",
						},
						{
							term: "Enter and exit",
							detail:
								"Entering and leaving elements keep their fade but lose the slide, zoom and rotation, and smooth scrolling is off.",
						},
						{
							term: "Loops",
							detail: (
								<>
									<Code>kerb</Code> and the skeleton pulse are declared inside{" "}
									<Code>prefers-reduced-motion: no-preference</Code>, so they start still. The kerb
									stripe stays visible; the spinner keeps its opacity pulse but nothing rotates.
									State is never carried by motion alone.
								</>
							),
						},
					]}
				/>
				<DoDont>
					<Verdict
						kind="do"
						title="Let what moves carry momentum with a spatial spring, keep colour and opacity on effects springs, and respect the system setting."
					/>
					<Verdict
						kind="dont"
						title="Pick a duration or curve by hand, bounce a colour, or run a loop that has no pause and means nothing."
					/>
				</DoDont>
			</DocSection>
		</DocPage>
	);
}
