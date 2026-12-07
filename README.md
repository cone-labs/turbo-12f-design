# turbo-12f design

The design system of **turbo-12f**, the Cloud Software Factory: colour, type, spacing, motion, the racing cues, the page patterns, the brand kit and a Base UI component library.

It is a fork of [Optics](https://github.com/huyhuyhuy8s/optics) (itself by [Agustín Mayol](https://github.com/agusmayol/optics)), kept under its MIT license (see `LICENSE`). The Optics components are restyled with turbo-12f's tokens; the documentation sections are new.

## What is in it

| Section     | Where                                              | What                                                                                                                                                                                 |
| :---------- | :------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Foundations | `/foundations/*`                                   | Colour (with contrast ratios and token downloads), typography, spacing and radius, motion and reduced motion, the racing cues with their single meanings, iconography                |
| Patterns    | `/patterns/*`                                      | Page widths and reading columns, Simple and Detailed, action next to information, urgent first, empty states, sidebar drill-in and back, conversation layout, mock UI template rules |
| Brand       | `/brand`, `/brand/usage`, `/brand/footer-wordmark` | The R1C2 mark, logotype and app icon as SVG and PNG for dark and light backgrounds, naming, safety area, usage and misuse, the footer wordmark spec                                  |
| Components  | `/components/*`, `/ai-elements/*`, `/blocks/*`     | The component docs (forked from Optics), themed, with shadcn and npm install paths                                                                                                   |

The visual language is **Obsidian + Plum + Electric Orchid**, with a dark and a light mode that follow the system setting until the person picks one. Orchid is only for the one main button, links, the active indicator and the mark. Type is Geist Sans and Geist Mono (the `geist` package) with Noto Sans as a script fallback and Symbols Nerd Font Mono for Nerd Font icons. There is no serif face anywhere.

## Tokens

`app/tokens.css` is a copy of the product's single token file (`design/tokens/tokens.css` in the turbo-12f repository). `public/tokens/` carries `tokens.css`, `tokens.json`, `tokens.ts` and `tokens.go` for download. Change a colour in the product's `tokens.json` and regenerate; do not edit colours in this site's own stylesheet. `app/design-system.css` maps the variables into Tailwind v4 and defines the racing utilities (`kerb`, `kerb-danger`, `racing-line`, `track-dots`, `chequered`); the site and the npm package both use it.

Motion tokens are the exception: the Material 3 Expressive spring table in `registry/cone-labs/lib/motion.ts` is their source. `bun scripts/motion-tokens.ts` writes the `--motion-*` block of both `tokens.css` copies, the `motion` group of `tokens.json`, the `spring-*` utilities in `app/design-system.css` and the `motion` registry item; `check:design` fails when any of them is stale. Copy the block back into the product's token file when it changes.

## Brand files

`public/brand/` holds the production kit (SVG, PNG, 2048px marks, 3840px logotypes, social cards, wallpapers) and `turbo-12f-brand-kit.zip`. They are copies of `assets/brand/final/` and `assets/brand/wallpapers/` in the product repository. The favicon, app icon and OG image are made from the same mark.

## Develop

```bash
bun install
bun dev          # http://localhost:3000, use `bun --bun next dev -p 8816` for another port
bun run check-types
bun run build
```

`dev`, `build` and `check-types` first run `bun run generate`, which copies the component sources into `registry/cone-labs/dist` and extracts the props tables. Both outputs are git-ignored.

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin; it feeds the metadata, the sitemap and the registry URLs shown in the install snippets.

## Branches and releases

Open every pull request against `staging` (the default branch); merging there deploys nothing. `staging` is the only branch that merges into `main`, and a merge into `main` is a release: Vercel deploys production once. `vercel.json` turns off every other branch and every pull request preview, and the project's Ignored Build Step skips any build not on `main` from a branch that predates that config.

- Feature pull requests add a line under `## Unreleased` in `CHANGELOG.md`.
- To release, on a branch from `staging` run `bun run release <patch|minor|major|x.y.z>`: it bumps `version` in `package.json` and `packages/design/package.json` and renames `## Unreleased` to `## <version> (YYYY-MM-DD)` under a fresh empty `## Unreleased`. Merge that pull request into `staging`, then open the release pull request `staging` into `main`.
- After the release merges, publish the same version to npm from `main`: `npm login` as a member of the `cone-labs` npm organization, then `bun run publish:design` (it builds first).
- Never open a pull request into `main` from any other branch; nothing but this rule stops it.
- Merge `staging` into `main` with a merge commit, so `staging` stays an ancestor of `main`.

## Using the components

Two ways, both documented at `/installation`:

- **shadcn registry `@cone-labs`.** `registry.json` lists every item; `bun run registry:build` writes them to `public/r/{name}.json` at deploy. A project adds `"@cone-labs": "https://design.turbo-12f.ggff.net/r/{name}.json"` under `registries` in its `components.json`, then runs `npx shadcn@latest add @cone-labs/button`. Files land in `components/cone-labs/`.
- **npm package `@cone-labs/design`** in `packages/design`. `bun run pack:design` builds one ESM module and declaration file per registry source into `packages/design/dist`, with `styles.css` (tokens, `app/design-system.css`, shadcn variants) and optional `fonts.css`. Imports are `@cone-labs/design/<item>`, for example `@cone-labs/design/ai-elements/chat`.

Registry sources under `registry/cone-labs/` import each other only through `@/registry/cone-labs/...`, so both outputs resolve them.

## Tech stack

Next.js 16, React 19, Tailwind CSS v4, Base UI, TypeScript, Bun and Vite+.

## License

MIT. Copyright (c) 2025 Agustín Mayol for Optics; the turbo-12f design additions are released under the same license.
