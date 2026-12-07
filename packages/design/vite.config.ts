import { fileURLToPath } from "node:url";
import { defineConfig } from "vite-plus";

const repo = fileURLToPath(new URL("../../", import.meta.url));
const registry = `${repo}registry/cone-labs`;

// One output module per registry source file, so `@cone-labs/design/<name>` mirrors the shadcn registry item
// `@cone-labs/<name>` and each module keeps its own "use client" directive.
export default defineConfig({
	pack: {
		entry: [`${registry}/**/*.{ts,tsx}`, `!${registry}/**/*.d.ts`, `!${registry}/dist/**`],
		root: registry,
		unbundle: true,
		platform: "browser",
		format: "esm",
		fixedExtension: false,
		// tsgo emits declarations relative to this tsconfig's folder, so it lives at the repo root, above the registry.
		dts: { tsconfig: `${repo}tsconfig.design.json` },
		alias: { "@/registry/cone-labs": registry },
		copy: [
			"styles.css",
			"fonts.css",
			`${repo}app/tokens.css`,
			`${repo}app/design-system.css`,
			{ from: `${repo}node_modules/shadcn/dist/tailwind.css`, rename: "shadcn.css" },
			{
				from: [
					`${repo}node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2`,
					`${repo}node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2`,
				],
				to: "dist/fonts",
			},
			{ from: `${repo}node_modules/geist/LICENSE.txt`, to: "dist/fonts", rename: "OFL.txt" },
			`${repo}LICENSE`,
		],
	},
});
