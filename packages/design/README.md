# @cone-labs/design

The design system of turbo-12f: Base UI components, AI elements and blocks restyled with the turbo-12f tokens (Obsidian + Plum + Electric Orchid). Docs and live examples: <https://design.turbo-12f.ggff.net>.

Needs React 19 and Tailwind CSS v4.

## Install

```bash
npm install @cone-labs/design
```

Import the stylesheet after Tailwind in your global CSS. It brings the tokens, the theme mapping, the racing utilities (`kerb`, `kerb-danger`, `chequered`, `racing-line`, `track-dots`) and tells Tailwind to scan the package for class names.

```css
@import "tailwindcss";
@import "@cone-labs/design/fonts.css"; /* optional: Geist and Noto under the names the tokens use */
@import "@cone-labs/design/styles.css";
```

Dark mode follows a `dark` class on an ancestor, for example `<html class="dark">` or next-themes with `attribute="class"`.

## Use

Each component is its own entry point, named like its page on the docs site:

```tsx
import { Button } from "@cone-labs/design/button";
import { Card, CardContent, CardHeader, CardTitle } from "@cone-labs/design/card";
import { ErrorBlock } from "@cone-labs/design/blocks/error-block";
import { Chat } from "@cone-labs/design/ai-elements/chat";
```

`avatar` imports `next/image` and `sonner` imports `next-themes`; install those in the app that uses them.

## Copy instead of install

To own the source, add components with the shadcn CLI from the `@cone-labs` registry instead; see <https://design.turbo-12f.ggff.net/installation>.

## License

MIT. Forked from [Optics](https://github.com/agusmayol/optics) by Agustín Mayol. Geist is under the SIL Open Font License (`dist/fonts/OFL.txt`).
