import type { Metadata } from "next";
import { DocPage, DocSection } from "@/components/doc";
import {
	Snippet,
	SnippetCopyButton,
	SnippetHeader,
	SnippetTabsContent,
} from "@/registry/optics/code-snippet";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Installation" };

const registriesConfig = `"registries": {
  "@optics": "https://${new URL(site.url).host}/r/{name}.json"
}`;

export default function Page() {
	const registryPrefix = "@optics";

	return (
		<DocPage
			title="Installation"
			description="The components are Optics components built with Base UI and Tailwind CSS, restyled with the turbo-12f tokens. They follow the shadcn/ui philosophy: components are not installed as dependencies, but copied into your project so you have full control over them."
		>
			<DocSection
				title="Step 1. Install the shadcn CLI"
				description="Optics uses the official shadcn CLI to add components to your project."
			>
				<Snippet>
					<SnippetHeader className="ps-4 flex gap-4 bg-transparent border-0">
						<span className="text-xs font-mono">bunx --bun shadcn@latest init</span>
						<SnippetCopyButton value="bunx --bun shadcn@latest init" />
					</SnippetHeader>
					<SnippetTabsContent>bunx --bun shadcn@latest init</SnippetTabsContent>
				</Snippet>
			</DocSection>

			<DocSection
				title="Step 2. Add the Optics registry"
				description={
					<>
						Add the registry to <code className="font-mono">components.json</code> so the CLI can
						resolve the <code className="font-mono">{registryPrefix}</code> prefix:
					</>
				}
			>
				<Snippet>
					<SnippetHeader className="ps-4 flex gap-4 bg-transparent border-0">
						<span className="text-xs font-mono">components.json</span>
						<SnippetCopyButton value={registriesConfig} />
					</SnippetHeader>
					<SnippetTabsContent textClassName="whitespace-pre" dir="ltr">
						{registriesConfig}
					</SnippetTabsContent>
				</Snippet>
			</DocSection>

			<DocSection
				title="Step 3. Add components"
				description="Now you can add any component from the Optics registry:"
			>
				<Snippet>
					<SnippetHeader className="ps-4 flex gap-4 bg-transparent border-0">
						<span className="text-xs font-mono">
							bunx --bun shadcn@latest add {registryPrefix}/accordion
						</span>
						<SnippetCopyButton value={`bunx --bun shadcn@latest add ${registryPrefix}/accordion`} />
					</SnippetHeader>
					<SnippetTabsContent>
						bunx --bun shadcn@latest add {registryPrefix}/accordion
					</SnippetTabsContent>
				</Snippet>
				<p className="text-sm text-muted-foreground">
					This copies the accordion component and its dependencies into your project.
				</p>
			</DocSection>
		</DocPage>
	);
}
