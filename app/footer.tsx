import { ForesightLink as Link } from "@/components/link";
import { FooterWordmark } from "@/components/brand-mark";
import { site } from "@/lib/site";

const columns = [
	{
		title: "Foundations",
		links: [
			{ name: "Colour", href: "/foundations/colour" },
			{ name: "Typography", href: "/foundations/typography" },
			{ name: "Racing cues", href: "/foundations/racing" },
		],
	},
	{
		title: "Patterns",
		links: [
			{ name: "Page widths", href: "/patterns/page-widths" },
			{ name: "Simple and Detailed", href: "/patterns/simple-detailed" },
			{ name: "Mock UI templates", href: "/patterns/mock-ui-templates" },
		],
	},
	{
		title: "Brand",
		links: [
			{ name: "Assets", href: "/brand" },
			{ name: "Footer wordmark", href: "/brand/footer-wordmark" },
			{ name: "Design tokens", href: "/foundations/colour#download" },
		],
	},
];

export function Footer() {
	return (
		<footer className="col-span-full border-t w-full bg-background relative z-20">
			<div className="flex flex-col gap-12 px-6 pt-12 pb-16 lg:px-12">
				<div className="flex flex-col justify-between gap-10 md:flex-row">
					<div className="flex max-w-sm flex-col gap-2 text-sm text-muted-foreground">
						<p className="text-foreground font-semibold">{site.name}</p>
						<p className="text-pretty">
							The patterns and brand of the {site.product} Cloud Software Factory, built on a fork
							of Optics.
						</p>
					</div>
					<nav
						aria-label="Footer"
						className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 sm:gap-x-16"
					>
						{columns.map((column) => (
							<div key={column.title} className="flex flex-col gap-3">
								<p className="text-sm font-semibold">{column.title}</p>
								<ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
									{column.links.map((link) => (
										<li key={link.href}>
											<Link href={link.href} className="hover:text-foreground transition-colors">
												{link.name}
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</nav>
				</div>

				<FooterWordmark />

				<div className="grid items-end gap-4 border-t pt-6 text-sm text-muted-foreground sm:grid-cols-[1fr_auto]">
					<p className="text-pretty">
						Fork of{" "}
						<Link
							href={site.upstream}
							target="_blank"
							rel="noopener noreferrer"
							className="text-primary underline underline-offset-3"
						>
							Optics
							<span className="sr-only"> (opens in a new tab)</span>
						</Link>{" "}
						by Agustín Mayol, MIT licensed. {site.organization}.
					</p>
					<Link
						href={site.repo}
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary underline underline-offset-3"
					>
						GitHub
						<span className="sr-only"> (opens in a new tab)</span>
					</Link>
				</div>
			</div>
			<div className="h-2.5 w-full bg-plum-rule" aria-hidden="true" />
		</footer>
	);
}
