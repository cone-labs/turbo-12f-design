#!/usr/bin/env bun
/**
 * Cuts a release on `staging`: bumps `version` in package.json and renames `## Unreleased` in CHANGELOG.md to
 * `## <version> (YYYY-MM-DD)`, leaving an empty `## Unreleased` above it.
 * Run: bun run release <patch|minor|major|x.y.z>
 */

import { $ } from "bun";

const bump = process.argv[2];
if (!bump) fail("usage: bun run release <patch|minor|major|x.y.z>");

const branch = (await $`git rev-parse --abbrev-ref HEAD`.text()).trim();
if (branch !== "staging") fail(`release from 'staging', not '${branch}'`);

const pkgText = await Bun.file("package.json").text();
const pkg: unknown = JSON.parse(pkgText);
if (!pkg || typeof pkg !== "object" || !("version" in pkg) || typeof pkg.version !== "string") {
	fail("package.json has no string 'version'");
}
const current = pkg.version;
const next = nextVersion(current, bump);

const changelog = await Bun.file("CHANGELOG.md").text();
const heading = /^## Unreleased\n/m.exec(changelog);
if (!heading) fail("CHANGELOG.md has no '## Unreleased' section");
const bodyStart = heading.index + heading[0].length;
const nextHeading = changelog.slice(bodyStart).search(/^## /m);
const bodyEnd = nextHeading === -1 ? changelog.length : bodyStart + nextHeading;
if (!changelog.slice(bodyStart, bodyEnd).trim())
	fail("'## Unreleased' in CHANGELOG.md is empty: nothing to release");

const date = new Date().toISOString().slice(0, 10);
await Bun.write(
	"CHANGELOG.md",
	`${changelog.slice(0, bodyStart)}\n## ${next} (${date})\n${changelog.slice(bodyStart)}`,
);
await Bun.write("package.json", pkgText.replace(`"version": "${current}"`, `"version": "${next}"`));

console.log(
	`${current} -> ${next}. Commit, push staging, then: gh pr create --base main --head staging --title "release: v${next}"`,
);

function nextVersion(version: string, bump: string): string {
	const [major, minor, patch] = parse(version, "package.json version");
	if (bump === "major") return `${major + 1}.0.0`;
	if (bump === "minor") return `${major}.${minor + 1}.0`;
	if (bump === "patch") return `${major}.${minor}.${patch + 1}`;
	const target = parse(bump, "release version");
	const order = target.findIndex((part, i) => part !== [major, minor, patch][i]);
	if (order === -1 || target[order] < [major, minor, patch][order])
		fail(`${bump} is not above ${version}`);
	return bump;
}

function parse(version: string, label: string): [number, number, number] {
	const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
	if (!match) fail(`${label} '${version}' is not x.y.z`);
	return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function fail(message: string): never {
	console.error(`release: ${message}`);
	process.exit(1);
}
