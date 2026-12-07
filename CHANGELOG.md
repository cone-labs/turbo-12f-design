# Changelog

Releases of [cone-labs/turbo-12f-design](https://github.com/cone-labs/turbo-12f-design), the design system of
turbo-12f. Versions follow [Semantic Versioning](https://semver.org/); before 1.0 a breaking change bumps the minor
number. Each version is a merge of `staging` into `main`, which deploys production once.

Add a line under `## Unreleased` in every pull request into `staging`. `bun run release <patch|minor|major|x.y.z>`
on `staging` renames that section to the new version and date and bumps `version` in `package.json` to match.

## Unreleased

## 0.1.0 (2026-12-07)

### Added

- turbo-12f design system forked from [Optics](https://github.com/huyhuyhuy8s/optics): foundations (colour, type,
  spacing, motion), patterns, brand kit and the Base UI component and AI Elements docs on Next.js 16, React 19 and
  Tailwind v4.
- Blocks section with the composable `FinishedBlock` registry item and its docs page. (#4, #5)
- Chequered-line utility and design token sync with the product's token file. (#2, #3)
- `check:design`, lint and type checks on pull requests.
