import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { DocPage, DocSection } from "@/components/doc";
import { ForesightLink as Link } from "@/components/link";
import { PropsTable } from "@/components/props-table";
import {
	Snippet,
	SnippetCopyButton,
	SnippetHeader,
	SnippetTabsContent,
} from "@/registry/cone-labs/code-snippet";

export const metadata: Metadata = { title: "Iconography" };

const installCommand = "bun add lucide-react";

export default function Page() {
	return (
		<DocPage
			title="Iconography"
			description="Lucide line icons, never emoji. In mock UI templates icons are 1.5px line SVG or absent. An icon supports a word; it does not replace it."
		>
			<DocSection
				title="Installation"
				description={
					<>
						This design system uses{" "}
						<Link
							href="https://lucide.dev/"
							rel="noopener noreferrer"
							target="_blank"
							className="inline-flex items-center gap-0.5 text-primary underline underline-offset-3"
						>
							Lucide icons
							<ArrowUpRight className="size-4" aria-hidden />
							<span className="sr-only"> (opens in a new tab)</span>
						</Link>
					</>
				}
			>
				<Snippet className="w-auto">
					<SnippetHeader className="ps-4 flex gap-4 bg-transparent border-0">
						<span className="text-xs font-mono">{installCommand}</span>
						<SnippetCopyButton value={installCommand} />
					</SnippetHeader>
					<SnippetTabsContent>{installCommand}</SnippetTabsContent>
				</Snippet>
			</DocSection>

			<DocSection title="Props">
				<PropsTable
					data={[
						{
							component: "<Icon />",
							props: [
								{
									name: "size",
									type: "number (default: 24)",
									description: "The size of the icon.",
								},
								{
									name: "color",
									type: "string (default: currentColor)",
									description: "The color of the icon.",
								},
								{
									name: "strokeWidth",
									type: "number (default: 2)",
									description: "The stroke width of the icon.",
								},
								{
									name: "absoluteStrokeWidth",
									type: "boolean (default: false)",
									description: "Whether to use absolute stroke width.",
								},
							],
						},
					]}
				/>
			</DocSection>
		</DocPage>
	);
}
