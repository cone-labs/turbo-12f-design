#!/usr/bin/env bun
/**
 * Fails when a registry item imports something the shadcn CLI would not install with it:
 *  - another item's file not listed in `registryDependencies`. The CLI copies only listed items and rewrites imports
 *    to them, so the consumer gets an import of a file that was never copied (`@/components/spinner` from `button`).
 *  - an npm package not in the `dependencies` of the item or of any item it pulls in.
 *  - a `dependencies` entry without this repo's version range (`recharts@^2.15.4`). Unpinned, the CLI installs the
 *    latest major, which the copied source may not compile against.
 * Run: bun scripts/check-registry.ts
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { exit } from "node:process";

interface RegistryItem {
	name: string;
	registryDependencies?: Array<string>;
	dependencies?: Array<string>;
	files: Array<{ path: string }>;
}

/** Packages every consumer already has. */
const provided: Record<string, true> = { react: true, "react-dom": true, next: true };

const root = join(import.meta.dirname, "..");
// registry.json follows the shadcn registry schema; `shadcn build` validates it on every deploy.
const registry = JSON.parse(readFileSync(join(root, "registry.json"), "utf8")) as {
	items: Array<RegistryItem>;
};
const items = registry.items;
const manifest = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as {
	dependencies: Record<string, string>;
	devDependencies: Record<string, string>;
};
const repoRanges: Record<string, string> = {
	...manifest.dependencies,
	...manifest.devDependencies,
};

const itemByName = new Map(items.map((item) => [item.name, item]));
const itemByModule = new Map<string, string>();
for (const item of items) {
	for (const file of item.files) {
		itemByModule.set(file.path.replace(/\.(tsx?|css)$/, ""), item.name);
	}
}

const dependencyNames = (item: RegistryItem) =>
	(item.registryDependencies ?? []).map((dep) =>
		dep.replace(/^.*\/r\//, "").replace(/\.json$/, ""),
	);
const packageName = (specifier: string) =>
	specifier
		.split("/")
		.slice(0, specifier.startsWith("@") ? 2 : 1)
		.join("/");

/** npm packages the CLI installs for an item: its own and those of every item it pulls in. */
function installedPackages(item: RegistryItem, seen = new Set<string>()): Set<string> {
	const packages = new Set<string>();
	if (seen.has(item.name)) {
		return packages;
	}
	seen.add(item.name);
	for (const dependency of item.dependencies ?? []) {
		packages.add(dependency.replace(/(?<=.)@.*$/, ""));
	}
	for (const name of dependencyNames(item)) {
		const dependency = itemByName.get(name);
		if (dependency) {
			for (const pkg of installedPackages(dependency, seen)) {
				packages.add(pkg);
			}
		}
	}
	return packages;
}

const problems: Array<string> = [];
for (const item of items) {
	const listed = new Set(dependencyNames(item));
	const packages = installedPackages(item);
	for (const dependency of item.dependencies ?? []) {
		const name = dependency.replace(/(?<=.)@.*$/, "");
		const expected = `${name}@${repoRanges[name]}`;
		if (!repoRanges[name]) {
			problems.push(`${item.name}: depends on ${name}, which package.json does not list`);
		} else if (dependency !== expected) {
			problems.push(`${item.name}: write "${expected}" in dependencies (got "${dependency}")`);
		}
	}
	for (const file of item.files) {
		const source = readFileSync(join(root, file.path), "utf8");
		for (const [, specifier] of source.matchAll(/(?:from|import)\s+"([^"]+)"/g)) {
			if (specifier.startsWith("@/registry/cone-labs/")) {
				const dependency = itemByModule.get(specifier.slice("@/".length));
				if (!dependency) {
					problems.push(`${item.name}: imports ${specifier}, which no registry item ships`);
				} else if (dependency !== item.name && !listed.has(dependency)) {
					problems.push(
						`${item.name}: imports ${specifier}; add ${dependency}.json to registryDependencies`,
					);
				}
			} else if (!specifier.startsWith(".") && !specifier.startsWith("@/")) {
				const pkg = packageName(specifier);
				if (!provided[pkg] && !packages.has(pkg)) {
					problems.push(`${item.name}: imports ${pkg}; add it to the item's dependencies`);
				}
			}
		}
		// spring-* utilities and their tokens arrive with the motion item's css and cssVars.
		if (
			item.name !== "motion" &&
			!listed.has("motion") &&
			/\bspring-(?:spatial|effects)-/.test(source)
		) {
			problems.push(
				`${item.name}: uses spring-* utilities; add motion.json to registryDependencies`,
			);
		}
	}
}

if (problems.length > 0) {
	console.error([...new Set(problems)].join("\n"));
	exit(1);
}
console.log(`Registry check passed (${items.length} items).`);
