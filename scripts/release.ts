#!/usr/bin/env bun
/**
 * Cuts a release: bumps `version` in package.json and packages/design/package.json (the @cone-labs/design npm package
 * ships with the site's version) and renames `## Unreleased` in CHANGELOG.md to `## <version> (YYYY-MM-DD)`, leaving
 * an empty `## Unreleased` above it.
 * Run: bun run release <patch|minor|major|x.y.z>
 */

import { readFileSync, writeFileSync } from "node:fs";
import { argv, exit } from "node:process";

const bump = argv[2];
if (!bump) {
	fail("usage: bun run release <patch|minor|major|x.y.z>");
}

const pkgText = readFileSync("package.json", "utf8");
const pkg: unknown = JSON.parse(pkgText);
if (!pkg || typeof pkg !== "object" || !("version" in pkg) || typeof pkg.version !== "string") {
	fail("package.json has no string 'version'");
}
const current = pkg.version;
const next = nextVersion(current, bump);

const changelog = readFileSync("CHANGELOG.md", "utf8");
const heading = /^## Unreleased\n/m.exec(changelog);
if (!heading) {
	fail("CHANGELOG.md has no '## Unreleased' section");
}
const bodyStart = heading.index + heading[0].length;
const nextHeading = changelog.slice(bodyStart).search(/^## /m);
const bodyEnd = nextHeading === -1 ? changelog.length : bodyStart + nextHeading;
if (!changelog.slice(bodyStart, bodyEnd).trim()) {
	fail("'## Unreleased' in CHANGELOG.md is empty: nothing to release");
}
const designPkgText = readFileSync("packages/design/package.json", "utf8");
if (!designPkgText.includes(`"version": "${current}"`)) {
	fail(`packages/design/package.json is not at version ${current}`);
}

const date = new Date().toISOString().slice(0, 10);
writeFileSync(
	"CHANGELOG.md",
	`${changelog.slice(0, bodyStart)}\n## ${next} (${date})\n${changelog.slice(bodyStart)}`,
);
writeFileSync("package.json", pkgText.replace(`"version": "${current}"`, `"version": "${next}"`));
writeFileSync(
	"packages/design/package.json",
	designPkgText.replace(`"version": "${current}"`, `"version": "${next}"`),
);

console.log(
	`${current} -> ${next}. Merge this into staging, then: gh pr create --base main --head staging --title "release: v${next}". Merging into main deploys the site and publishes @cone-labs/design.`,
);

function nextVersion(version: string, bump: string): string {
	const [major, minor, patch] = parse(version, "package.json version");
	if (bump === "major") {
		return `${major + 1}.0.0`;
	}
	if (bump === "minor") {
		return `${major}.${minor + 1}.0`;
	}
	if (bump === "patch") {
		return `${major}.${minor}.${patch + 1}`;
	}
	const target = parse(bump, "release version");
	const order = target.findIndex((part, i) => part !== [major, minor, patch][i]);
	if (order === -1 || target[order] < [major, minor, patch][order]) {
		fail(`${bump} is not above ${version}`);
	}
	return bump;
}

function parse(version: string, label: string): [number, number, number] {
	const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
	if (!match) {
		fail(`${label} '${version}' is not x.y.z`);
	}
	return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function fail(message: string): never {
	console.error(`release: ${message}`);
	exit(1);
}
