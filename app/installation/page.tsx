import type { Metadata } from "next";
import { DocPage, DocSection } from "@/components/doc";
import {
	Snippet,
	SnippetCopyButton,
	SnippetHeader,
	SnippetTabsContent,
	SnippetTabsContents,
} from "@/registry/cone-labs/code-snippet";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Installation" };

const registriesConfig = `"registries": {
  "@cone-labs": "https://${new URL(site.url).host}/r/{name}.json"
}`;

const stylesheet = `@import "tailwindcss";
@import "@cone-labs/design/fonts.css";
@import "@cone-labs/design/styles.css";`;

const usage = `import { Button } from "@cone-labs/design/button";
import { ErrorBlock } from "@cone-labs/design/blocks/error-block";
import { Chat } from "@cone-labs/design/ai-elements/chat";`;

function Command({ label, code }: { label: string; code: string }) {
	return (
		<Snippet defaultValue="code">
			<SnippetHeader className="ps-4 flex gap-4 bg-transparent border-0">
				<span className="text-xs font-mono text-muted-foreground">{label}</span>
				<SnippetCopyButton value={code} />
			</SnippetHeader>
			<SnippetTabsContents>
				<SnippetTabsContent value="code" textClassName="whitespace-pre" dir="ltr">
					{code}
				</SnippetTabsContent>
			</SnippetTabsContents>
		</Snippet>
	);
}

export default function Page() {
	return (
		<DocPage
			title="Installation"
			description="Base UI components and AI elements, forked from Optics and restyled with the turbo-12f tokens. Copy their source into your project with the shadcn CLI, or install the compiled package from npm."
		>
			<DocSection
				title="shadcn CLI, step 1. Initialise"
				description="Copying gives you the source to change. Set up the shadcn CLI once per project:"
			>
				<Command label="Terminal" code="bunx --bun shadcn@latest init" />
			</DocSection>

			<DocSection
				title="shadcn CLI, step 2. Add the @cone-labs registry"
				description={
					<>
						Add the registry to <code className="font-mono">components.json</code> so the CLI
						resolves the <code className="font-mono">@cone-labs</code> prefix:
					</>
				}
			>
				<Command label="components.json" code={registriesConfig} />
			</DocSection>

			<DocSection
				title="shadcn CLI, step 3. Add components"
				description="Each component page has its install command. This copies the accordion and what it depends on:"
			>
				<Command label="Terminal" code="bunx --bun shadcn@latest add @cone-labs/accordion" />
			</DocSection>

			<DocSection
				title="npm, step 1. Install the package"
				description="The package suits apps that take updates instead of owning the source. It needs React 19 and Tailwind CSS v4."
			>
				<Command label="Terminal" code="bun add @cone-labs/design" />
			</DocSection>

			<DocSection
				title="npm, step 2. Import the stylesheet"
				description={
					<>
						In your global CSS, after Tailwind. <code className="font-mono">styles.css</code> brings
						the tokens, the theme and the racing utilities, and makes Tailwind scan the package;{" "}
						<code className="font-mono">fonts.css</code> is optional and loads Geist and Noto. Dark
						mode follows a <code className="font-mono">dark</code> class on an ancestor.
					</>
				}
			>
				<Command label="app/globals.css" code={stylesheet} />
			</DocSection>

			<DocSection
				title="npm, step 3. Import components"
				description="Each component is its own entry point, named like its page here:"
			>
				<Command label="page.tsx" code={usage} />
			</DocSection>
		</DocPage>
	);
}
