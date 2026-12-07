import { Check, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The frame of a documentation page: title, one sentence, the signature plum divider, then sections. */
export function DocPage({
	title,
	description,
	children,
	eyebrow,
}: {
	title: string;
	description?: ReactNode;
	children: ReactNode;
	eyebrow?: string;
}) {
	return (
		<main id="main" tabIndex={-1} className="flex flex-col flex-1 bg-background">
			<header className="flex flex-col gap-3 p-6 lg:p-12 pb-8">
				{eyebrow && <p className="text-sm text-muted-foreground">{eyebrow}</p>}
				<h1 className="text-32 font-semibold text-balance">{title}</h1>
				{description && (
					<p className="text-muted-foreground text-20 max-w-[68ch] text-pretty">{description}</p>
				)}
			</header>
			<div className="turbo-plum-divider mx-6 lg:mx-12" aria-hidden />
			<div className="flex flex-col gap-12 p-6 lg:p-12 min-w-0">{children}</div>
		</main>
	);
}

export function DocSection({
	id,
	title,
	description,
	children,
	className,
}: {
	id?: string;
	title: string;
	description?: ReactNode;
	children?: ReactNode;
	className?: string;
}) {
	return (
		<section id={id} className={cn("flex flex-col gap-4 scroll-mt-24 min-w-0", className)}>
			<div className="flex flex-col gap-2">
				<h2 className="text-24 font-semibold">{title}</h2>
				{description && (
					<p className="text-muted-foreground max-w-[68ch] text-pretty">{description}</p>
				)}
			</div>
			{children}
		</section>
	);
}

/** Running prose in the 68ch reading column. */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
	return (
		<div
			className={cn(
				"flex flex-col gap-3 max-w-[68ch] text-pretty [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-3 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:bg-muted [&_code]:rounded-md [&_code]:px-1.5 [&_code]:py-0.5 [&_ul]:list-disc [&_ul]:ps-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5 [&_ol]:list-decimal [&_ol]:ps-5 [&_ol]:flex [&_ol]:flex-col [&_ol]:gap-1.5",
				className,
			)}
		>
			{children}
		</div>
	);
}

/** A live example inside one outer frame, with an optional caption below. */
export function Specimen({
	children,
	caption,
	className,
	bodyClassName,
}: {
	children: ReactNode;
	caption?: ReactNode;
	className?: string;
	bodyClassName?: string;
}) {
	return (
		<figure className={cn("flex flex-col gap-2 min-w-0", className)}>
			<div className={cn("rounded-lg border bg-card overflow-hidden min-w-0", bodyClassName)}>
				{children}
			</div>
			{caption && (
				<figcaption className="text-sm text-muted-foreground text-pretty">{caption}</figcaption>
			)}
		</figure>
	);
}

/** One do or one don't: icon plus word, never colour alone. */
export function Verdict({
	kind,
	title,
	children,
}: {
	kind: "do" | "dont";
	title: string;
	children?: ReactNode;
}) {
	const Icon = kind === "do" ? Check : X;
	return (
		<div className="flex flex-col gap-2 min-w-0">
			<p
				className={cn(
					"flex items-center gap-1.5 text-sm font-semibold",
					kind === "do" ? "text-success" : "text-danger",
				)}
			>
				<Icon className="size-4 shrink-0" aria-hidden />
				{kind === "do" ? "Do" : "Don't"}
			</p>
			<p className="font-medium text-pretty">{title}</p>
			{children}
		</div>
	);
}

export function DoDont({ children }: { children: ReactNode }) {
	return <div className="grid gap-8 md:grid-cols-2">{children}</div>;
}

/** Hairline-separated key / value rows: the default way to list facts. */
export function FactList({
	rows,
	className,
}: {
	rows: Array<{ term: ReactNode; detail: ReactNode }>;
	className?: string;
}) {
	return (
		<dl className={cn("flex flex-col divide-y border-y", className)}>
			{rows.map((row, i) => (
				<div key={i} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6">
					<dt className="font-medium text-pretty">{row.term}</dt>
					<dd className="text-muted-foreground text-pretty">{row.detail}</dd>
				</div>
			))}
		</dl>
	);
}

export function Code({ children }: { children: ReactNode }) {
	return (
		<code className="font-mono text-[0.85em] bg-muted rounded-md px-1.5 py-0.5">{children}</code>
	);
}
