import { Download } from "lucide-react";
import type { Metadata } from "next";
import { AssetTable } from "@/components/brand-assets";
import { Code, DocPage, DocSection, FactList, Prose } from "@/components/doc";
import { ForesightLink as Link } from "@/components/link";
import { assetGroups, kit, socialCards, wallpapers } from "@/lib/brand-assets";
import type { Download as DownloadItem } from "@/lib/brand-assets";
import { Button } from "@/registry/cone-labs/button";

export const metadata: Metadata = {
	title: "Brand assets",
	description:
		"The turbo-12f symbol, logotype and app icon in SVG and PNG, for dark and light backgrounds.",
};

function FileList({ items }: { items: Array<DownloadItem> }) {
	return (
		<ul className="grid gap-x-8 sm:grid-cols-2">
			{items.map((item) => (
				<li
					key={item.href}
					className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b py-3 first:border-t sm:[&:nth-child(2)]:border-t"
				>
					<div className="min-w-0 flex-1">
						<p className="font-medium">{item.name}</p>
						<p className="text-sm text-muted-foreground text-pretty">{item.note}</p>
					</div>
					<Button
						variant="outline"
						size="sm"
						nativeButton={false}
						render={
							<a href={item.href} download>
								<Download aria-hidden />
								PNG
								<span className="font-mono tabular-nums text-muted-foreground">{item.size}</span>
								<span className="sr-only">, {item.name}</span>
							</a>
						}
					/>
				</li>
			))}
		</ul>
	);
}

export default function Page() {
	return (
		<DocPage
			title="Brand assets"
			description="The turbo-12f mark is R1C2 parallel lanes: two stepped parallelograms kissing at the centre, a racing livery. Pick the file by the background it sits on."
			eyebrow="Brand"
		>
			<div className="flex flex-wrap items-center gap-3">
				<Button
					nativeButton={false}
					render={
						<a href={kit.href} download>
							<Download aria-hidden />
							Download the brand kit
						</a>
					}
				/>
				<p className="text-sm text-muted-foreground">{kit.note}.</p>
			</div>

			<DocSection id="naming" title="Naming">
				<FactList
					rows={[
						{
							term: <Code>turbo-12f</Code>,
							detail:
								"The product. Always lowercase with a hyphen, even at the start of a sentence, in a title and in a button.",
						},
						{
							term: "Cloud Software Factory",
							detail:
								'What it is. Capitalised as a descriptor, after the name; in running copy it is "the factory".',
						},
						{ term: "turbo-12f design", detail: "This design system." },
						{ term: <Code>t12</Code>, detail: "The command-line tool. Monospace, lowercase." },
						{
							term: "R1C2 parallel lanes",
							detail: "The name of the mark. In copy, call it the mark.",
						},
						{ term: "CONE Orgs", detail: "The organisation behind it." },
					]}
				/>
				<Prose>
					<p>
						More on <Link href="/brand/usage">spacing, usage and what to avoid</Link>, and the{" "}
						<Link href="/brand/footer-wordmark">footer wordmark</Link>.
					</p>
				</Prose>
			</DocSection>

			{assetGroups.map((group) => (
				<DocSection
					key={group.id}
					id={group.id}
					title={group.title}
					description={group.description}
				>
					<AssetTable group={group} />
				</DocSection>
			))}

			<DocSection
				id="social"
				title="Social cards"
				description="GitHub and link-preview cards, at the sizes the platforms ask for."
			>
				<FileList items={socialCards} />
			</DocSection>

			<DocSection
				id="wallpapers"
				title="Wallpapers"
				description="Obsidian, plum and orchid for desktop and phone."
			>
				<FileList items={wallpapers} />
			</DocSection>

			<DocSection id="sheet" title="Kit overview">
				<Link
					href="/brand/turbo-12f-brand-kit-sheet.png"
					target="_blank"
					className="block max-w-3xl overflow-hidden rounded-lg border"
					aria-label="Open the brand kit sheet (opens in a new tab)"
				>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src="/brand/turbo-12f-brand-kit-sheet.png"
						alt="Brand kit sheet: dark and light symbol, horizontal logotypes, app icons and small-size legibility"
						className="w-full"
					/>
				</Link>
			</DocSection>
		</DocPage>
	);
}
