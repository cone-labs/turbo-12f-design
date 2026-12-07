# turbo-12f design

**The design system of turbo-12f, the Cloud Software Factory.**

[turbo-12f design](https://design.turbo-12f.ggff.net) is the colour, type, spacing, motion, racing cues, page patterns, brand kit and React component library behind turbo-12f. The components are built on Base UI and Tailwind CSS v4, ship through a shadcn registry and an npm package, and follow the same tokens as the product.

![turbo-12f design](https://design.turbo-12f.ggff.net/opengraph-image)

## Why turbo-12f design?

- **One set of tokens**: Obsidian + Plum + Electric Orchid, dark and light, copied from the product's single token file, so docs, product and components never drift.
- **Accessible by default**: Base UI primitives, visible focus on every control, RTL-safe logical utilities, reduced motion always respected, and a `check:design` gate that rejects the usual regressions.
- **Material 3 Expressive motion**: six springs (spatial and effects, fast, default and slow) as CSS utilities and motion/react transitions.
- **Racing cues with one meaning each**: kerb, racing line, track dots and chequered, documented with when and when not to use them.
- **Copy or install**: take the source with the shadcn CLI, or the compiled package from npm.

## Installation

### shadcn registry

Add the `@cone-labs` registry to `components.json` once:

```json
"registries": {
  "@cone-labs": "https://design.turbo-12f.ggff.net/r/{name}.json"
}
```

Then add components; their source lands in `components/cone-labs/` with everything they import:

```bash
npx shadcn@latest add @cone-labs/button
```

Replace `button` with any component name from the [documentation](https://design.turbo-12f.ggff.net/components).

### npm package

```bash
npm install @cone-labs/design
```

Import the stylesheet after Tailwind CSS v4, then import each component from its own entry point:

```css
@import "tailwindcss";
@import "@cone-labs/design/fonts.css"; /* optional: Geist and Noto */
@import "@cone-labs/design/styles.css";
```

```tsx
import { Button } from "@cone-labs/design/button";
import { Chat } from "@cone-labs/design/ai-elements/chat";
```

Dark mode follows a `dark` class on an ancestor. Full steps: [design.turbo-12f.ggff.net/installation](https://design.turbo-12f.ggff.net/installation).

## What's inside

| Section     | Where                                          | What                                                                                                            |
| :---------- | :--------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| Foundations | `/foundations/*`                               | Colour with contrast ratios and token downloads, typography, spacing and radius, motion, racing cues, icons     |
| Patterns    | `/patterns/*`                                  | Page widths, Simple and Detailed, action next to information, urgent first, empty states, sidebar, conversation |
| Brand       | `/brand/*`                                     | The R1C2 mark, logotype and app icon in SVG and PNG, naming, usage and misuse, the footer wordmark              |
| Components  | `/components/*`, `/ai-elements/*`, `/blocks/*` | Every component with live examples, props and both install paths                                                |

## Development

To run the documentation site locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/cone-labs/turbo-12f-design.git
   ```
2. Install dependencies:
   ```bash
   bun install
   ```
3. Run the development server on http://localhost:3000:
   ```bash
   bun dev
   ```

Before a pull request, run `bun run check` (format, lint, design and registry rules) and `bun run check-types`. Set `NEXT_PUBLIC_SITE_URL` to the deployed origin; it feeds the metadata, the sitemap and the registry URLs in the install snippets.

## Registry and package builds

```bash
bun run registry:build   # registry.json -> public/r/{name}.json (runs on every deploy)
bun run pack:design      # packages/design/dist: one ESM module and .d.ts per component, styles.css, fonts.css
```

Registry sources live in `registry/cone-labs/` and import each other only through `@/registry/cone-labs/...`, so both outputs resolve them. `check:design` fails when an item imports something its `registryDependencies` or pinned npm `dependencies` don't bring along.

## Tokens

`app/tokens.css` is a copy of the product's token file (`design/tokens/tokens.css` in the turbo-12f repository); change colours there and copy them back, never in this site's stylesheet. `app/design-system.css` maps the tokens into Tailwind v4 and defines the racing utilities; the site and the npm package both use it.

Motion tokens are generated: the spring table in `registry/cone-labs/lib/motion.ts` is the source, and `bun scripts/motion-tokens.ts` writes the `--motion-*` tokens, the `spring-*` utilities and the `motion` registry item. Copy the generated block back into the product's token file when it changes.

## Branches and releases

Pull requests target `staging`, the default branch; merging there deploys nothing. Only `staging` merges into `main`, and each merge into `main` is a release that Vercel deploys once.

- Add a line under `## Unreleased` in `CHANGELOG.md` in every pull request.
- To release, on a branch from `staging` run `bun run release <patch|minor|major|x.y.z>`, merge it into `staging`, then merge `staging` into `main` with a merge commit.
- The merge into `main` also publishes `@cone-labs/design` at the new version: the `Publish` workflow (`.github/workflows/publish.yml`) runs on every push to `main` and publishes only when npm doesn't have that version yet. It authenticates with npm trusted publishing, so no token is stored. `bun run publish:design` remains for a manual publish.

## Community

- **Website**: [design.turbo-12f.ggff.net](https://design.turbo-12f.ggff.net)
- **GitHub**: [cone-labs/turbo-12f-design](https://github.com/cone-labs/turbo-12f-design)
- **Issues**: [report a bug or ask for a component](https://github.com/cone-labs/turbo-12f-design/issues)

## License

Forked from [Optics](https://github.com/agusmayol/optics) by Agustín Mayol (via [huyhuyhuy8s/optics](https://github.com/huyhuyhuy8s/optics)). Licensed under the [MIT License](LICENSE); the turbo-12f additions are released under the same license. Geist is under the SIL Open Font License.
