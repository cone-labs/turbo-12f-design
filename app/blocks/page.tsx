"use client";
import { ArrowRight } from "lucide-react";
import { ForesightLink as Link } from "@/components/link";
import { Separator } from "@/registry/cone-labs/separator";

interface BlockEntry {
	name: string;
	href: string;
	description: string;
}

const BLOCKS: Array<BlockEntry> = [
	{
		name: "Error Block",
		href: "/blocks/error-block",
		description:
			"Unified error block with a danger kerb, step-by-step guidance, recovery actions, and copyable technical details.",
	},
	{
		name: "Finished Block",
		href: "/blocks/finished-block",
		description:
			"A framed section for completed work, topped with a two-row racing finish strip and a high-contrast checkered-flag header.",
	},
];

export default function Page() {
	return (
		<div className="flex flex-col flex-1 gap-8 bg-background">
			<div className="flex flex-col gap-4 p-6 lg:p-12 pb-4">
				<h1 className="text-40 font-semibold text-balance">Blocks</h1>
				<p className="text-muted-foreground text-20 font-normal! text-pretty">
					Composed product sections built from turbo-12f primitives and racing cues. Drop-in blocks
					that stay router-agnostic and follow the token system.
				</p>
			</div>

			<Separator decoration />

			<div className="flex flex-col gap-6 p-6 lg:p-12 pt-4">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					{BLOCKS.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className="group flex flex-col justify-between gap-2 rounded-xl border bg-card p-5 text-card-foreground transition-colors hover:bg-muted/50"
						>
							<div className="flex items-center justify-between gap-2">
								<h2 className="text-sm font-medium">{item.name}</h2>
								<ArrowRight className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
							</div>
							<p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
						</Link>
					))}
				</div>

				<div className="mt-2 text-center text-sm text-muted-foreground">
					<p>
						Showing {BLOCKS.length.toLocaleString()}{" "}
						{new Intl.PluralRules().select(BLOCKS.length) === "one" ? "block" : "blocks"}
					</p>
				</div>
			</div>
		</div>
	);
}
