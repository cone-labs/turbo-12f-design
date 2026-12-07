#!/usr/bin/env bun
/**
 * Fails when source drifts from the turbo-12f design system:
 *  - Tailwind palette colour classes (use the tokens: bg-card, text-success, border-border, ...)
 *  - raw hex / rgb() / hsl() / oklch() colours outside the allowlist
 *  - emoji
 *  - serif faces
 *  - ALL-CAPS labels (uppercase)
 *  - weights above 600 (font-bold, font-extrabold, font-black)
 *  - transition-all (name the properties that change)
 *  - text below 12px
 *  - physical left/right utilities in the component library (use ms-, pe-, text-start, inset-s-...)
 *  - registry sources importing app code (`@/lib/...`, `@/hooks/...`): the shadcn registry and the npm package only
 *    resolve `@/registry/cone-labs/...`
 *  - hand-picked easing and duration (ease-out, duration-150, motion's `ease: [...]`): motion uses the springs, the
 *    spring-* utilities in CSS and spring() from lib/motion in motion/react
 *  - a spatial spring on a layout property (width, height, top, margin, grid-template-rows, ...): its overshoot and
 *    longer settle re-lay out the page for longer; layout transitions use the effects spring of the same speed
 *
 * A line (or the line after a `design-check: allow <reason>` comment) can opt out on purpose.
 * Run: bun scripts/check-design.ts
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, "..");
const roots = ["app", "components", "hooks", "lib", "registry/cone-labs"];
const extensions = [".ts", ".tsx", ".css"];
const skipDirs = new Set(["node_modules", "dist", ".next", "r"]);

/** Files that show exact brand or token values on purpose. */
const rawColourAllowlist = new Set([
	"app/tokens.css",
	"app/opengraph-image.tsx", // ImageResponse cannot read CSS variables
	"app/layout.tsx", // <meta name="theme-color"> needs literal values
]);

/** Brand documentation shows exact brand colours and deliberate "Don't" misuse tiles. */
const brandDocs = (file: string) =>
	file.startsWith("app/brand/") ||
	file === "components/brand-assets.tsx" ||
	file === "lib/brand-assets.ts";

const paletteNames =
	"slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const colourUtilities =
	"bg|text|border|ring|ring-offset|from|to|via|fill|stroke|outline|decoration|shadow|accent|caret|divide|placeholder|inset-shadow|drop-shadow";

const rules: Array<{
	id: string;
	message: string;
	test: RegExp;
	allowlisted?: (file: string) => boolean;
	/** A match that is fine on purpose; the rule then looks at the next match on the line. */
	skip?: (match: string) => boolean;
}> = [
	{
		id: "palette",
		message:
			"Tailwind palette colour; use a token (bg-card, text-success, text-muted-foreground, border-border...)",
		test: new RegExp(
			`(?<![\\w-])(?:[a-z0-9-]+:)*-?(?:${colourUtilities})-(?:${paletteNames})-\\d{2,3}(?:/\\d+)?(?![\\w-])`,
		),
	},
	{
		id: "palette-var",
		message: "Tailwind palette variable (var(--color-blue-800)); use a token",
		test: new RegExp(`--color-(?:${paletteNames})-\\d{2,3}`),
	},
	{
		id: "white-black",
		message: "Fixed white or black; use background, foreground or a token",
		test: /(?<![\w-])(?:[a-z0-9-]+:)*(?:bg|text|border|ring|fill|stroke|from|to|via)-(?:white|black)(?:\/\d+)?(?![\w-])/,
		allowlisted: brandDocs,
	},
	{
		id: "raw-colour",
		message: "Raw colour value; use a CSS variable from tokens.css",
		test: /(?<![&\w])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/,
		allowlisted: (file) => rawColourAllowlist.has(file) || brandDocs(file),
	},
	{
		id: "emoji",
		message: "Emoji; use an icon or a word",
		test: /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/u,
	},
	{
		id: "serif",
		message: "Serif face; the system is Geist Sans and Geist Mono only",
		test: /(?<![\w-])font-serif(?![\w-])|\bui-serif\b|\bGeorgia\b|\bTimes New Roman\b|font-?[Ff]amily[^;\n]*(?<!sans-)\bserif\b/,
	},
	{
		id: "weight",
		message: "Weight 700 or heavier; the system uses 400, 500 and 600",
		test: /(?<![\w-])(?:[a-z0-9-]+:)*font-(?:bold|extrabold|black)(?![\w-])/,
	},
	{
		id: "uppercase",
		message: "ALL-CAPS label; use sentence case",
		test: /(?<![\w-])(?:[a-z0-9-]+:)*(?:uppercase|text-transform:\s*uppercase)(?![\w-])/,
	},
	{
		id: "transition-all",
		message:
			"transition-all; name the properties that change (transition-colors, transition-[opacity,scale])",
		test: /(?<![\w-])(?:[^\s"'`]*:)?transition-all(?![\w-])|transition:\s*all\b/,
	},
	{
		id: "tiny-text",
		message: "Text below 12px; use text-xs or larger",
		test: /(?<![\w-])(?:[^\s"'`]*:)?text-\[(?:(?:\d|1[01])px|0\.(?:[0-6]\d*|7[0-4]\d*)rem)\]/,
	},
	{
		id: "physical",
		message:
			"Physical left/right utility; use the logical one so RTL mirrors (ms-, me-, ps-, pe-, text-start, border-s, rounded-s, inset-s-)",
		// `!` may lead (`!border-l-0`) or trail (`border-l-0!`) the utility in Tailwind v4. Values start the way
		// Tailwind values do (a number, `[`, `(`, auto, full, px), so prose like "right-clicking" isn't flagged.
		test: /(?<=^|[\s"'`])(?:[^\s"'`]*:)?!?-?(?:(?:m[lr]|p[lr]|scroll-[mp][lr]|border-[lr]|rounded-(?:tl|tr|bl|br|l|r)|left|right)-(?:[\d[(]|auto\b|full\b|px\b|none\b|sm\b|md\b|lg\b|xl\b|2xl\b|3xl\b|4xl\b|(?:[a-z]+-)*[a-z]+\/\d)[^\s"'`]*|(?:text-(?:left|right)|border-[lr]|rounded-[lr])!?)(?=$|[\s"'`])/,
		// The registry ships to products; the docs and demos are what consumers copy, so both are checked.
		allowlisted: (file) => !/^(registry\/cone-labs|app|components)\//.test(file),
		// Placement keyed to a physical side prop, code (always LTR) and left-50% centring are physical on purpose.
		skip: (match) =>
			/side=|direction=|\.line/.test(match) || /(?:left|right)-(?:1\/2|\[50%\])$/.test(match),
	},
	{
		id: "registry-import",
		message:
			"Registry source imports app code; move it into registry/cone-labs/ and import @/registry/cone-labs/..., so the shadcn registry and @cone-labs/design both ship it",
		test: /(?:from\s+|import\s*\(\s*)["']@\/(?!registry\/cone-labs\/)/,
		allowlisted: (file) => !file.startsWith("registry/cone-labs/"),
	},
	{
		id: "motion-curve",
		message:
			"Hand-picked easing or duration; use a spring utility (spring-effects-fast for colour and opacity, spring-spatial-default for movement, ...)",
		// duration-0 is "no transition", not a curve. ease-linear stays for constant-speed loops.
		test: /(?<![\w-])(?:[^\s"'`]*:)?(?:ease-(?:out|in|in-out|drawer)|duration-(?!0(?!\d))\d+)(?![\w-])/,
		allowlisted: (file) => !/^(registry\/cone-labs|app|components)\//.test(file),
	},
	{
		id: "motion-transition",
		message: "Hand-picked motion/react timing; pass spring(name, reducedMotion) from lib/motion",
		test: /\bease:\s*\[|type:\s*"spring",\s*(?:duration|bounce)/,
		allowlisted: (file) => !/^(registry\/cone-labs|app|components)\//.test(file),
	},
	{
		id: "spring-layout",
		message:
			"Spatial spring on a layout property; use spring-effects-<speed> (no overshoot, shorter), or move it with transform",
		test: /^(?=.*\bspring-spatial-).*transition-\[[^\]]*\b(?:width|height|top|left|right|bottom|margin|padding|inset[\w-]*|grid-template[\w-]*)\b/,
		allowlisted: (file) => !/^(registry\/cone-labs|app|components)\//.test(file),
	},
];

function walk(dir: string, out: Array<string>): void {
	for (const name of readdirSync(dir)) {
		if (skipDirs.has(name)) {
			continue;
		}
		const path = join(dir, name);
		if (statSync(path).isDirectory()) {
			walk(path, out);
		} else if (extensions.some((e) => name.endsWith(e))) {
			out.push(path);
		}
	}
}

const files: Array<string> = [];
for (const r of roots) {
	walk(join(root, r), files);
}

let violations = 0;
for (const path of files.sort()) {
	const file = relative(root, path);
	const lines = readFileSync(path, "utf8").split("\n");
	lines.forEach((line, i) => {
		const allowed =
			/design-check:\s*allow/.test(line) || /design-check:\s*allow/.test(lines[i - 1] ?? "");
		if (allowed) {
			return;
		}
		for (const rule of rules) {
			if (rule.allowlisted?.(file)) {
				continue;
			}
			const match = rule.skip
				? [...line.matchAll(new RegExp(rule.test.source, `${rule.test.flags}g`))].find(
						(m) => !rule.skip?.(m[0]),
					)
				: rule.test.exec(line);
			if (!match) {
				continue;
			}
			violations += 1;
			console.error(`${file}:${i + 1}  [${rule.id}] ${match[0]}  ${rule.message}`);
		}
	});
}

if (violations > 0) {
	console.error(
		`\n${violations} design violation${violations === 1 ? "" : "s"}. Fix them, or mark an intentional one with "design-check: allow <reason>".`,
	);
	process.exit(1);
}
console.log(`Design check passed (${files.length} files).`);
