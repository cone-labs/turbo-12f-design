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

			// Temporarily disabled during the @cloudflare/oxlint-config migration.
			// Each rule is re-enabled with fixes, or kept off with a reason, in its own commit.
			"@nkzw/no-instanceof": "off",
			eqeqeq: "off",
			"no-console": "off",
			"no-promise-executor-return": "off",
			"no-useless-assignment": "off",
			"import/no-namespace": "off",
			"quality/no-array-filter-map": "off",
			"quality/no-chained-type-assertions": "off",
			"quality/no-conditional-empty-object-spread": "off",
			"quality/no-known-value-widening": "off",
			"quality/no-object-parameters": "off",
			"quality/no-unsafe-dictionary-type": "off",
			"react/button-has-type": "off",
			"react/no-unescaped-entities": "off",
			"typescript/no-explicit-any": "off",
			"typescript/no-floating-promises": "off",
			"typescript/no-misused-promises": "off",
			"typescript/no-misused-spread": "off",
			"typescript/no-unnecessary-type-assertion": "off",
			"typescript/no-unsafe-argument": "off",
			"typescript/no-unsafe-assignment": "off",
			"typescript/no-unsafe-member-access": "off",
			"typescript/no-unsafe-return": "off",
			"typescript/no-unsafe-type-assertion": "off",
			"typescript/switch-exhaustiveness-check": "off",
			"typescript/unbound-method": "off",
			"unicorn/catch-error-name": "off",
			"unicorn/consistent-function-scoping": "off",
			"unicorn/prefer-at": "off",
			"unicorn/prefer-import-meta-properties": "off",
			"unicorn/prefer-set-has": "off",
			"unicorn/prefer-string-raw": "off",
			"unicorn/prefer-string-slice": "off",
		},
		overrides: [
			// Temporary: the inherited TypeScript override re-enables this rule.
			{
				files: ["**/*.{ts,tsx,mts,cts}"],
				rules: { "typescript/no-floating-promises": "off" },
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
