import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
	fmt: {
		useTabs: true,
		singleQuote: false,
		ignorePatterns: [".next/**", "public/**", "app/tokens.css", "registry/optics/dist/**"],
	},
	lint: {
		extends: [cloudflare],
		env: cloudflare.env,
		ignorePatterns: [
			...cloudflare.ignorePatterns,
			".next/**",
			"public/r/**",
			"registry/optics/dist/**",
		],
		// Carried forward from the previous config, which enabled the Next.js plugin.
		plugins: [...(cloudflare.plugins ?? []), "nextjs"],
		// Temporary: unused-directive reports are re-enabled in their own migration commit.
		options: { ...cloudflare.options, reportUnusedDisableDirectives: "off" },
		rules: {
			"nextjs/google-font-display": "error",
			"nextjs/google-font-preconnect": "error",
			"nextjs/inline-script-id": "error",
			"nextjs/next-script-for-ga": "error",
			"nextjs/no-assign-module-variable": "error",
			"nextjs/no-async-client-component": "error",
			"nextjs/no-before-interactive-script-outside-document": "error",
			"nextjs/no-css-tags": "error",
			"nextjs/no-document-import-in-page": "error",
			"nextjs/no-duplicate-head": "error",
			"nextjs/no-head-element": "error",
			"nextjs/no-head-import-in-document": "error",
			"nextjs/no-html-link-for-pages": "error",
			"nextjs/no-img-element": "error",
			"nextjs/no-page-custom-font": "error",
			"nextjs/no-script-component-in-head": "error",
			"nextjs/no-styled-jsx-in-document": "error",
			"nextjs/no-sync-scripts": "error",
			"nextjs/no-title-in-document-head": "error",
			"nextjs/no-typos": "error",
			"nextjs/no-unwanted-polyfillio": "error",

			// Kept off: its findings are lookup tables indexed by runtime strings (command groups,
			// file icons, demo panels), which need an index signature; `satisfies` would push
			// assertions to every lookup.
			"quality/no-known-value-widening": "off",

			// Kept off: every use narrows DOM values (EventTarget to Node/Element/HTMLElement,
			// Event to CustomEvent), where `instanceof` is the standard, type-safe check.
			"@nkzw/no-instanceof": "off",

			// Temporarily disabled during the @cloudflare/oxlint-config migration.
			// Each rule is re-enabled with fixes, or kept off with a reason, in its own commit.
		},
		overrides: [
			{
				// GuidedTour clones arbitrary children with `data-tour`/`data-step` attributes, which
				// React's element prop types can only accept through an open props record.
				files: ["registry/optics/guided-tour.tsx"],
				rules: { "quality/no-unsafe-dictionary-type": "off" },
			},
			{
				// Vendored polymorphic primitives (Slot, Highlight) clone arbitrary children and merge
				// their props; React's element types can't express that without assertions.
				files: ["registry/optics/helpers/primitives/**"],
				rules: {
					"typescript/no-unsafe-type-assertion": "off",
					"quality/no-chained-type-assertions": "off",
					"quality/no-unsafe-dictionary-type": "off",
				},
			},
			{
				// Build scripts parse JSON files committed to this repository.
				files: ["scripts/**"],
				rules: { "typescript/no-unsafe-type-assertion": "off" },
			},
			{
				// Registry components follow the shadcn convention (`import * as React`, Recharts and
				// resizable-panels namespaces) so they diff cleanly against upstream. The root hooks/lib
				// files listed here are byte-identical copies of registry files and must stay so.
				files: [
					"registry/optics/**",
					"hooks/use-auto-height.ts",
					"hooks/use-controlled-state.ts",
					"lib/get-strict-context.tsx",
				],
				rules: { "import/no-namespace": "off" },
			},
			{
				// Generator and check scripts report progress and failures on the terminal.
				files: ["scripts/**"],
				rules: { "no-console": "off" },
			},
			{
				// The toast manager wrappers mirror Base UI's `Data extends object = any` default so
				// consumers keep untyped `toast.data` access; `object` would break existing reads.
				files: ["registry/optics/toast.tsx"],
				rules: { "typescript/no-explicit-any": "off" },
			},
		],
	},
	run: {
		tasks: {
			"pipeline:prepare": {
				command: "bun run registry:build",
				dependsOn: ["sync:sources", "extract-props"],
			},
			"pipeline:dev": {
				command: "bun --bun next dev",
				dependsOn: ["sync:sources", "extract-props"],
				cache: false,
			},
			"pipeline:build": {
				command: "next build",
				dependsOn: ["sync:sources", "extract-props", "registry:build"],
				cache: {
					input: [
						"app/**",
						"components/**",
						"hooks/**",
						"lib/**",
						"public/**",
						"registry/**",
						"!public/r/**",
						"*.{js,jsx,ts,tsx}",
						"next.config.ts",
						"tsconfig.json",
						"package.json",
						"registry.json",
					],
					output: [".next/**", "registry/optics/dist/**"],
				},
			},
		},
	},
});
