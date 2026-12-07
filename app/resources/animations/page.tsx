"use client";

import NumberFlow from "@number-flow/react";
import { ArrowUpRight, Check, CheckCircle, Copy, Heart, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { ForesightLink as Link } from "@/components/link";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/cone-labs/lib/motion";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/registry/cone-labs/accordion";
import { Badge } from "@/registry/cone-labs/badge";
import { Button } from "@/registry/cone-labs/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/registry/cone-labs/card";
import {
	CodeBlock,
	CodeBlockBody,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockHeader,
	CodeBlockItem,
} from "@/registry/cone-labs/code-block";
import type { CodeBlockData } from "@/registry/cone-labs/code-block";
import { Separator } from "@/registry/cone-labs/separator";

function AnimatedCounter() {
	const [count, setCount] = useState(0);

	const handleIncrement = () => {
		setCount((prev) => prev + 1);
	};

	const handleDecrement = () => {
		setCount((prev) => Math.max(0, prev - 1));
	};

	return (
		<div className="flex items-center gap-4 p-6 bg-muted rounded-lg">
			<Button
				variant="outline"
				size="icon"
				onClick={handleDecrement}
				disabled={count === 0}
				aria-label="Decrease count"
			>
				<Minus className="h-4 w-4" />
			</Button>
			<div className="min-w-[4rem] text-center">
				<NumberFlow
					value={count}
					locales="en-US"
					format={{ useGrouping: false }}
					className="text-2xl font-semibold"
					willChange
				/>
			</div>
			<Button variant="outline" size="icon" onClick={handleIncrement} aria-label="Increase count">
				<Plus className="h-4 w-4" />
			</Button>
		</div>
	);
}

function AnimatedIcon() {
	const [isLiked, setIsLiked] = useState(false);
	const [isCopied, setIsCopied] = useState(false);
	const reduce = useReducedMotion();

	const handleLike = () => {
		setIsLiked(!isLiked);
	};

	const handleCopy = () => {
		setIsCopied(true);
		setTimeout(() => setIsCopied(false), 2000);
	};

	return (
		<div className="flex items-center gap-6 p-6 bg-muted rounded-lg">
			<button
				type="button"
				onClick={handleLike}
				aria-label="Like"
				aria-pressed={isLiked}
				className="group flex items-center gap-2 transition-colors hover:text-danger"
			>
				<motion.div
					animate={{ scale: reduce ? 1 : isLiked ? 1.1 : 1 }}
					transition={spring("spatial-fast", reduce ?? false)}
				>
					<Heart
						className={cn(
							"size-6 transition-colors",
							isLiked ? "fill-danger text-danger" : "text-muted-foreground",
						)}
					/>
				</motion.div>
			</button>

			<button
				type="button"
				onClick={handleCopy}
				aria-label={isCopied ? "Copied" : "Copy"}
				className="button"
			>
				<AnimatePresence mode="popLayout" initial={false}>
					<motion.div
						key={isCopied ? "check" : "copy"}
						// Reduced motion keeps the cross-fade and drops the scale and blur.
						initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.25, filter: "blur(4px)" }}
						animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
						exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.25, filter: "blur(4px)" }}
						transition={spring("spatial-fast", reduce ?? false)}
					>
						{isCopied ? (
							<Check className="size-5.5" />
						) : (
							<Copy className="size-5.5 text-muted-foreground" />
						)}
					</motion.div>
				</AnimatePresence>
			</button>
		</div>
	);
}

function ProgressIndicator() {
	const [progress, setProgress] = useState(0);
	const [running, setRunning] = useState(true);
	const reduce = useReducedMotion();

	useEffect(() => {
		if (!running) {
			return;
		}
		const interval = setInterval(() => {
			setProgress((prev) => (prev >= 100 ? 0 : prev + 10));
		}, 1000);

		return () => clearInterval(interval);
	}, [running]);

	return (
		<div className="p-6 bg-muted rounded-lg w-full max-w-full overflow-hidden">
			<div className="mb-4 w-full max-w-full">
				<div className="flex justify-between items-center text-sm text-muted-foreground mb-2 gap-8">
					<span id="demo-progress-label">Progress</span>
					<div className="flex items-center gap-3 shrink-0">
						<div className="flex items-center gap-0.5">
							<NumberFlow value={progress} locales="es-ES" className="font-medium" willChange />
							<span>%</span>
						</div>
						<Button size="sm" variant="outline" onClick={() => setRunning((r) => !r)}>
							{running ? "Pause" : "Play"}
						</Button>
					</div>
				</div>
				<div
					className="w-full rounded-full h-2 overflow-hidden"
					role="progressbar"
					aria-labelledby="demo-progress-label"
					aria-valuenow={progress}
					aria-valuemin={0}
					aria-valuemax={100}
				>
					{/* scaleX stays on the compositor; animating width forces layout every frame. */}
					<motion.div
						className="racing-line h-full w-full rounded-full origin-left rtl:origin-right"
						initial={{ scaleX: 0 }}
						animate={{ scaleX: progress / 100 }}
						transition={reduce ? { duration: 0 } : spring("spatial-default")}
					/>
				</div>
			</div>
		</div>
	);
}

const numberFlowCode: [CodeBlockData, ...Array<CodeBlockData>] = [
	{
		language: "jsx",
		filename: "number-flow-counter.jsx",
		code: `import NumberFlow from '@number-flow/react';
import { useState } from 'react';

function AnimatedCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-4">
      <button aria-label="Decrease count" onClick={() => setCount(c => c - 1)}>-</button>
      <NumberFlow
        value={count}
        locales="en-US"
        format={{ useGrouping: false }}
        className="text-2xl font-semibold"
        willChange
      />
      <button aria-label="Increase count" onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  );
}`,
	},
];

const iconAnimationCode: [CodeBlockData, ...Array<CodeBlockData>] = [
	{
		language: "jsx",
		filename: "animated-icon.jsx",
		code: `import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Heart, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { spring } from '@/registry/cone-labs/lib/motion';


function AnimatedIcon() {
  const [isLiked, setIsLiked] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const reduce = useReducedMotion();

  // Reduced motion keeps the opacity fade and drops scale and blur.
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.25, filter: 'blur(4px)' };
  const shown = reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' };

  return (
    <div className="flex items-center gap-4">
      <button
        aria-label="Like"
        aria-pressed={isLiked}
        onClick={() => setIsLiked(!isLiked)}
      >
        <motion.div
          animate={{ scale: reduce ? 1 : isLiked ? 1.1 : 1 }}
          transition={spring('spatial-fast', reduce)}
        >
          <Heart className={isLiked ? "fill-danger" : ""} />
        </motion.div>
      </button>

      <button
        aria-label={isCopied ? "Copied" : "Copy"}
        onClick={() => setIsCopied(true)}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={isCopied ? "check" : "copy"}
            initial={hidden}
            animate={shown}
            exit={hidden}
            transition={spring('spatial-fast', reduce)}
          >
            {isCopied ? <Check /> : <Copy />}
          </motion.div>
        </AnimatePresence>
      </button>
    </div>
  );
}`,
	},
];

const layoutAnimationCode: [CodeBlockData, ...Array<CodeBlockData>] = [
	{
		language: "jsx",
		filename: "layout-animation.jsx",
		code: `import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

function LayoutAnimation() {
  const [items, setItems] = useState([1, 2, 3]);
  const reduce = useReducedMotion();

  const addItem = () => {
    setItems(prev => [...prev, prev.length + 1]);
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(item => item !== id));
  };

  // Reduced motion: fade only, no scale and no layout movement.
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 };

  return (
    <div>
      <button onClick={addItem}>Add item</button>
      <motion.div layout={!reduce} className="space-y-2">
        <AnimatePresence>
          {items.map(item => (
            <motion.div
              key={item}
              layout={!reduce}
              initial={hidden}
              animate={{ opacity: 1, scale: 1 }}
              exit={hidden}
              transition={spring('spatial-default', reduce)}
              className="p-4 bg-muted rounded"
            >
              Item {item}
              <button onClick={() => removeItem(item)}>Remove</button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}`,
	},
];

const cssAnimationCode: [CodeBlockData, ...Array<CodeBlockData>] = [
	{
		language: "css",
		filename: "css-animations.css",
		code: `/* Colour and opacity use an effects spring, movement a spatial spring (tokens.css). */
.transition-smooth {
  transition-property: opacity, translate, scale;
  transition-duration: var(--motion-spatial-default-duration);
  transition-timing-function: var(--motion-spatial-default);
}

/* Hover lift: only on devices that hover, only when motion is welcome */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .hover-lift {
    transition: translate var(--motion-spatial-fast-duration) var(--motion-spatial-fast);
  }

  .hover-lift:hover {
    translate: 0 -2px;
  }
}

/* Loading: opacity only, so it is safe under reduced motion */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-pulse {
  animation: pulse 2s linear infinite;
}

/* Stagger: fade for everyone, add movement only when motion is welcome */
.stagger-item {
  animation: fadeIn var(--motion-effects-default-duration) var(--motion-effects-default) both;
}

.stagger-item:nth-child(1) { animation-delay: 0ms; }
.stagger-item:nth-child(2) { animation-delay: 100ms; }
.stagger-item:nth-child(3) { animation-delay: 200ms; }

@media (prefers-reduced-motion: no-preference) {
  .stagger-item {
    animation-name: fadeInUp;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    translate: 0 12px;
  }
}`,
	},
];

export default function Page() {
	return (
		<main
			id="main"
			tabIndex={-1}
			className="min-h-[calc(100vh-128px)] flex flex-col flex-1 gap-8 bg-background"
		>
			<div className="flex flex-col gap-4 p-6 lg:p-12 pb-4">
				<h1 className="text-40 font-semibold text-balance">Animations</h1>
				<p className="text-muted-foreground text-20 font-normal! text-pretty">
					Animations enhance user experience by providing visual feedback, guiding attention, and
					creating delightful interactions. This guide provides practical examples and best
					practices for implementing animations in Next.js applications.
				</p>
			</div>

			<Separator decoration />

			<div className="flex flex-col items-start justify-start gap-12 lg:gap-24 p-6 lg:p-12 pt-4">
				<div className="flex flex-col gap-4 w-full">
					<div className="flex items-center justify-between">
						<Button
							nativeButton={false}
							variant="link"
							className="gap-1 h-auto min-w-0 shrink whitespace-normal text-start"
							render={
								<Link
									href="https://number-flow.barvian.me/"
									target="_blank"
									rel="noopener noreferrer"
								>
									<h2 className="text-xl lg:text-[1.5rem] leading-[1.2] lg:tracking-[-0.02em] font-semibold flex items-center gap-3 pb-4 break-words">
										<Badge
											variant="outline"
											className="tabular-nums aspect-square squircle-none rounded-sm"
										>
											1
										</Badge>
										Number Animations
									</h2>
									<ArrowUpRight size={16} className="mb-4" />
									<span className="sr-only"> (opens in a new tab)</span>
								</Link>
							}
						/>
					</div>
					<p className="text-muted-foreground text-sm lg:leading-7">
						Smooth number transitions with NumberFlow for counters, statistics, and progress
						indicators. Perfect for dashboards and data visualizations.
					</p>
					<div className="flex flex-col gap-4">
						<Card className="pt-0 pb-0 bg-background">
							<CardHeader className="p-6">
								<CardTitle>Animated Counter</CardTitle>
								<CardDescription>
									Smooth number transitions for counters and statistics
								</CardDescription>
							</CardHeader>
							<CardContent className="px-6">
								<div className="flex justify-center mb-4">
									<AnimatedCounter />
								</div>
							</CardContent>
							<CardFooter className="px-0 py-0 pt-0! -mb-0! rounded-b-xl">
								<Accordion type="single" collapsible className="w-full">
									<AccordionItem value="codeblock" className="rounded-b-xl">
										<AccordionTrigger
											className="px-4 py-4 flex-row-reverse items-center justify-end [&>svg]:rotate-270 [&[data-panel-open]>svg]:rotate-360 hover:no-underline hover:cursor-pointer rounded-none"
											showArrow
										>
											Show Code
										</AccordionTrigger>
										<AccordionContent
											className="border-b-0 border-x-0 border-t pb-0 shadow-none"
											keepRendered
										>
											<CodeBlock
												data={numberFlowCode}
												defaultValue={numberFlowCode[0].filename}
												className="border-none rounded-none rounded-b-xl shadow-none group"
											>
												<CodeBlockHeader className="border-0 absolute inset-e-0 z-10 bg-transparent">
													<CodeBlockCopyButton />
												</CodeBlockHeader>
												<CodeBlockBody>
													{(item) => (
														<CodeBlockItem key={item.filename} value={item.filename}>
															<CodeBlockContent
																language={item.language}
																className="bg-sidebar text-[0.8125rem]"
															>
																{item.code}
															</CodeBlockContent>
														</CodeBlockItem>
													)}
												</CodeBlockBody>
											</CodeBlock>
										</AccordionContent>
									</AccordionItem>
								</Accordion>
							</CardFooter>
						</Card>

						<Card className="pt-0 pb-0 bg-background">
							<CardHeader className="p-6">
								<CardTitle>Progress Indicator</CardTitle>
								<CardDescription>
									Animated progress bars with smooth number transitions
								</CardDescription>
							</CardHeader>
							<CardContent className="p-6 overflow-hidden">
								<div className="flex justify-center w-full max-w-full">
									<ProgressIndicator />
								</div>
							</CardContent>
						</Card>
					</div>
				</div>

				<div className="flex flex-col gap-4 w-full">
					<div className="flex items-center justify-between">
						<Button
							nativeButton={false}
							variant="link"
							className="gap-1 h-auto min-w-0 shrink whitespace-normal text-start"
							render={
								<Link href="https://motion.dev/" target="_blank" rel="noopener noreferrer">
									<h2 className="text-xl lg:text-[1.5rem] leading-[1.2] lg:tracking-[-0.02em] font-semibold flex items-center gap-3 pb-4 break-words">
										<Badge
											variant="outline"
											className="tabular-nums aspect-square squircle-none rounded-sm"
										>
											2
										</Badge>
										Icon Animations with Motion
									</h2>
									<ArrowUpRight size={16} className="mb-4" />
									<span className="sr-only"> (opens in a new tab)</span>
								</Link>
							}
						/>
					</div>
					<p className="text-muted-foreground text-sm lg:leading-7">
						Delightful icon animations using Motion (Framer Motion) for scale, rotation, and state
						changes. Add personality to your interface interactions.
					</p>
					<Card className="pt-0 pb-0 bg-background">
						<CardHeader className="p-6">
							<CardTitle>Interactive Icons</CardTitle>
							<CardDescription>
								Icon animations with scale, rotation, and state changes
							</CardDescription>
						</CardHeader>
						<CardContent className="px-6">
							<div className="flex justify-center mb-4">
								<AnimatedIcon />
							</div>
						</CardContent>
						<CardFooter className="px-0 py-0 pt-0! -mb-0! rounded-b-xl">
							<Accordion type="single" collapsible className="w-full">
								<AccordionItem value="codeblock" className="rounded-b-xl">
									<AccordionTrigger
										className="px-4 py-4 flex-row-reverse items-center justify-end [&>svg]:rotate-270 [&[data-panel-open]>svg]:rotate-360 hover:no-underline hover:cursor-pointer rounded-none"
										showArrow
									>
										Show Code
									</AccordionTrigger>
									<AccordionContent
										className="border-b-0 border-x-0 border-t pb-0 shadow-none"
										keepRendered
									>
										<CodeBlock
											data={iconAnimationCode}
											defaultValue={iconAnimationCode[0].filename}
											className="border-none rounded-none rounded-b-xl shadow-none group"
										>
											<CodeBlockHeader className="border-0 absolute inset-e-0 z-10 bg-transparent">
												<CodeBlockCopyButton />
											</CodeBlockHeader>
											<CodeBlockBody>
												{(item) => (
													<CodeBlockItem key={item.filename} value={item.filename}>
														<CodeBlockContent
															language={item.language}
															className="bg-sidebar text-[0.8125rem]"
														>
															{item.code}
														</CodeBlockContent>
													</CodeBlockItem>
												)}
											</CodeBlockBody>
										</CodeBlock>
									</AccordionContent>
								</AccordionItem>
							</Accordion>
						</CardFooter>
					</Card>
				</div>

				<div className="flex flex-col gap-4 w-full">
					<div className="flex items-center justify-between">
						<Button
							nativeButton={false}
							variant="link"
							className="gap-1 h-auto min-w-0 shrink whitespace-normal text-start"
							render={
								<Link
									href="https://motion.dev/docs/react-layout-animations"
									target="_blank"
									rel="noopener noreferrer"
								>
									<h2 className="text-xl lg:text-[1.5rem] leading-[1.2] lg:tracking-[-0.02em] font-semibold flex items-center gap-3 pb-4 break-words">
										<Badge
											variant="outline"
											className="tabular-nums aspect-square squircle-none rounded-sm"
										>
											3
										</Badge>
										Layout Animations
									</h2>
									<ArrowUpRight size={16} className="mb-4" />
									<span className="sr-only"> (opens in a new tab)</span>
								</Link>
							}
						/>
					</div>
					<p className="text-muted-foreground text-sm lg:leading-7">
						Animate layout changes automatically when items are added, removed, or reordered.
						Perfect for dynamic lists and grids.
					</p>
					<Card className="pt-0 pb-0 bg-background">
						<CardFooter className="px-0 py-0 pt-0! -mb-0! rounded-b-xl">
							<Accordion type="single" collapsible className="w-full">
								<AccordionItem value="codeblock" className="rounded-b-xl">
									<AccordionTrigger
										className="px-4 py-4 flex-row-reverse items-center justify-end [&>svg]:rotate-270 [&[data-panel-open]>svg]:rotate-360 hover:no-underline hover:cursor-pointer rounded-none"
										showArrow
									>
										Layout Animation Example
									</AccordionTrigger>
									<AccordionContent
										className="border-b-0 border-x-0 border-t pb-0 shadow-none"
										keepRendered
									>
										<CodeBlock
											data={layoutAnimationCode}
											defaultValue={layoutAnimationCode[0].filename}
											className="border-none rounded-none rounded-b-xl shadow-none group"
										>
											<CodeBlockHeader className="border-0 absolute inset-e-0 z-10 bg-transparent">
												<CodeBlockCopyButton />
											</CodeBlockHeader>
											<CodeBlockBody>
												{(item) => (
													<CodeBlockItem key={item.filename} value={item.filename}>
														<CodeBlockContent
															language={item.language}
															className="bg-sidebar text-[0.8125rem]"
														>
															{item.code}
														</CodeBlockContent>
													</CodeBlockItem>
												)}
											</CodeBlockBody>
										</CodeBlock>
									</AccordionContent>
								</AccordionItem>
							</Accordion>
						</CardFooter>
					</Card>
				</div>

				<div className="flex flex-col gap-4 w-full">
					<div className="flex items-center justify-between">
						<Button
							nativeButton={false}
							variant="link"
							className="gap-1 h-auto min-w-0 shrink whitespace-normal text-start"
							render={
								<Link
									href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations"
									target="_blank"
									rel="noopener noreferrer"
								>
									<h2 className="text-xl lg:text-[1.5rem] leading-[1.2] lg:tracking-[-0.02em] font-semibold flex items-center gap-3 pb-4 break-words">
										<Badge
											variant="outline"
											className="tabular-nums aspect-square squircle-none rounded-sm"
										>
											4
										</Badge>
										Pure CSS Animations
									</h2>
									<ArrowUpRight size={16} className="mb-4" />
									<span className="sr-only"> (opens in a new tab)</span>
								</Link>
							}
						/>
					</div>
					<p className="text-muted-foreground text-sm lg:leading-7">
						Lightweight CSS animations for hover effects, loading states, and transitions. No
						JavaScript required for simple animations.
					</p>
					<Card className="pt-0 pb-0 bg-background">
						<CardFooter className="px-0 py-0 pt-0! -mb-0! rounded-b-xl">
							<Accordion type="single" collapsible className="w-full">
								<AccordionItem value="codeblock" className="rounded-b-xl">
									<AccordionTrigger
										className="px-4 py-4 flex-row-reverse items-center justify-end [&>svg]:rotate-270 [&[data-panel-open]>svg]:rotate-360 hover:no-underline hover:cursor-pointer rounded-none"
										showArrow
									>
										CSS Animation Examples
									</AccordionTrigger>
									<AccordionContent
										className="border-b-0 border-x-0 border-t pb-0 shadow-none"
										keepRendered
									>
										<CodeBlock
											data={cssAnimationCode}
											defaultValue={cssAnimationCode[0].filename}
											className="border-none rounded-none rounded-b-xl shadow-none group"
										>
											<CodeBlockHeader className="border-0 absolute inset-e-0 z-10 bg-transparent">
												<CodeBlockCopyButton />
											</CodeBlockHeader>
											<CodeBlockBody>
												{(item) => (
													<CodeBlockItem key={item.filename} value={item.filename}>
														<CodeBlockContent
															language={item.language}
															className="bg-sidebar text-[0.8125rem]"
														>
															{item.code}
														</CodeBlockContent>
													</CodeBlockItem>
												)}
											</CodeBlockBody>
										</CodeBlock>
									</AccordionContent>
								</AccordionItem>
							</Accordion>
						</CardFooter>
					</Card>
				</div>
			</div>

			<Separator decoration />

			<div className="flex flex-col items-start justify-start gap-12 p-6 lg:p-12 pt-4">
				<div className="flex flex-col gap-8 w-full">
					<h3 className="text-xl font-semibold">Best Practices</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<Card decorations>
							<CardHeader>
								<CardTitle>Performance Guidelines</CardTitle>
							</CardHeader>
							<CardContent className="text-sm space-y-2">
								<p className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
									<span>Use transform and opacity for smooth 60fps animations</span>
								</p>
								<p className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
									<span>Avoid animating layout properties (width, height, top)</span>
								</p>
								<p className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
									<span>Use will-change sparingly and remove after animation</span>
								</p>
								<p className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
									<span>Test performance on lower-end devices</span>
								</p>
							</CardContent>
						</Card>

						<Card decorations>
							<CardHeader>
								<CardTitle>User Experience Guidelines</CardTitle>
							</CardHeader>
							<CardContent className="text-sm space-y-2">
								<p className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
									<span>
										Use effects springs for colour and opacity, spatial springs for movement and
										size
									</span>
								</p>
								<p className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
									<span>
										Effects springs never bounce; spatial springs overshoot a little, so keep them
										for movement
									</span>
								</p>
								<p className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
									<span>
										Under prefers-reduced-motion, drop movement, scale and blur, and keep an opacity
										fade
									</span>
								</p>
								<p className="flex items-start gap-2">
									<CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
									<span>Provide meaningful feedback for user actions</span>
								</p>
							</CardContent>
						</Card>
					</div>
				</div>

				<div className="w-full flex flex-wrap items-center gap-8">
					<Button
						nativeButton={false}
						variant="link"
						render={
							<Link href="https://motion.dev/" target="_blank" rel="noopener noreferrer">
								Motion (Framer Motion)
								<ArrowUpRight size={16} />
								<span className="sr-only"> (opens in a new tab)</span>
							</Link>
						}
					/>

					<Button
						nativeButton={false}
						variant="link"
						render={
							<Link
								href="https://number-flow.barvian.me/"
								target="_blank"
								rel="noopener noreferrer"
							>
								NumberFlow
								<ArrowUpRight size={16} />
								<span className="sr-only"> (opens in a new tab)</span>
							</Link>
						}
					/>

					<Button
						nativeButton={false}
						variant="link"
						render={
							<Link href="https://web.dev/animations/" target="_blank" rel="noopener noreferrer">
								Web.dev Animation Guide
								<ArrowUpRight size={16} />
								<span className="sr-only"> (opens in a new tab)</span>
							</Link>
						}
					/>

					<Button
						nativeButton={false}
						variant="link"
						render={
							<Link href="https://animations.dev/" target="_blank" rel="noopener noreferrer">
								Animations.dev
								<ArrowUpRight size={16} />
								<span className="sr-only"> (opens in a new tab)</span>
							</Link>
						}
					/>
				</div>
			</div>
		</main>
	);
}
