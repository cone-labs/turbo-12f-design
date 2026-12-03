# Finished Block Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a top-level **Blocks** section to `turbo-12f-design` starting with a composable, installable **Finished Block** (`registry/optics/blocks/finished-block.tsx`), and sync the `.chequered` / `.chequered-line` racing finish CSS utilities from `cone-labs/turbo-12f#46`.

**Architecture:** Mirror the existing **AI Elements** section pattern (`app/blocks/layout.tsx` re-exporting `app/components/layout.tsx`, `app/blocks/page.tsx` overview, `app/blocks/finished-block/page.tsx` interactive demo using `ComponentConfig`). Place the block source in `registry/optics/blocks/finished-block.tsx`, register it in `registry.json`, and run `bun run generate` so `sync-source-files.ts` and `extract-props.ts` produce the `.tsx.txt` and `.json` artifacts consumed by the docs page.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, `@base-ui/react` (`useRender`, `mergeProps`), `shadcn` registry CLI, `vite-plus` (`vp check`), Bun.

**Spec:** `docs/superpowers/specs/2026-12-03-finished-block-design.md`

## Global Constraints

- Must pass `bun run check` (`vp check --deny-warnings && bun run check:design`), `bun run check-types`, and `bun run build`.
- All styling must use design-system tokens only (no Tailwind palette colours, no raw hex/rgb/oklch colours, no `font-bold`, no `uppercase`, no emoji).
- Do not add `@phosphor-icons/react`; use a crisp 16×16 inline checkered-flag SVG inside `FinishedBlockIcon`.
- Do not couple `FinishedBlock` to any specific router (`next/link` or `react-router`).
- Keep valid HTML list semantics (`<ul>` containing `<li>`) regardless of whether a row uses `render={<a ... />}` or default `<div>`.

## Review Focus

- **Empty list:** `FinishedBlock` should render cleanly without broken borders or double padding when `FinishedBlockList` has zero items (or consumers omit the block when empty).
- **Router-agnostic link rows:** `FinishedBlockItem` with `render={<a href="..." />}` must render `<li><a ...>...</a></li>` (valid HTML) with full focus-visible ring and hover state, not an `<a>` directly inside `<ul>`.
- **Long titles / narrow viewports:** Row titles (`min-w-0 flex-1 truncate`) and trailing metadata (`shrink-0 tabular-nums`) must not overflow or wrap awkwardly inside the `rounded-xl overflow-hidden` frame.
- **Dark & light theme contrast:** `.chequered-line` (26% `--foreground`) and `.chequered` (18% `--foreground`) and the checkered-flag SVG (`currentColor` via `text-foreground`) must stay legible in both themes without raw colours.
- **Registry & script pipeline:** `bun run generate` and `bun run registry:build` must succeed cleanly and rewrite `@/registry/optics/...` imports to `@/components/optics/...` in `dist/blocks/finished-block.tsx.txt`.

---

### Task 1: Sync racing finish CSS utilities and Racing cues docs

**Files:**

- Modify: `app/globals.css:503-513`
- Modify: `app/foundations/racing/page.tsx:1-222`

**Interfaces:**

- Produces: Tailwind CSS utilities `.chequered` (18% `repeating-conic-gradient`, `10px 10px`) and `.chequered-line` (26% `repeating-conic-gradient`, `0.5rem 0.5rem`) in `app/globals.css`.

- [ ] **Step 1: Update `.chequered` and add `.chequered-line` in `app/globals.css`**

Replace `@utility chequered` at `app/globals.css:503-512` with:

- `@utility chequered`: `background-image: repeating-conic-gradient(color-mix(in oklab, var(--foreground) 18%, transparent) 0 25%, transparent 0 50%); background-size: 10px 10px;`
- `@utility chequered-line`: `background-image: repeating-conic-gradient(color-mix(in oklab, var(--foreground) 26%, transparent) 0 25%, transparent 0 50%); background-size: 0.5rem 0.5rem;`

- [ ] **Step 2: Document `chequered-line` and updated contrast in `app/foundations/racing/page.tsx`**

1. Add a `chequered-line` entry to `cues` (meaning: `"Finished section strip"`, detail: `"Two-row finish strip across the top of a Finished block. Higher contrast than chequered so it reads cleanly at 8px."`).
2. Render a preview swatch for `chequered-line` in the cues list (`<div className="chequered-line box-content h-2 w-full max-w-[12rem] rounded-xs border" />`).
3. Update the `Implementation notes` colour detail from `"chequered uses --foreground at 7%"` to `"chequered uses --foreground at 18%, chequered-line uses --foreground at 26%"`.

- [ ] **Step 3: Verify design rules, lint, and types**

Run: `bun run check && bun run check-types`
Expected: 0 lint/format errors, `Design check passed`, 0 TypeScript errors.

- [ ] **Step 4: Commit**

```bash
git add app/globals.css app/foundations/racing/page.tsx
git commit -m "feat(design): add chequered-line utility and bump chequered contrast"
```

---

### Task 2: Create composable `FinishedBlock` registry block and register it

**Files:**

- Create: `registry/optics/blocks/finished-block.tsx`
- Modify: `registry.json`
- Generated: `registry/optics/dist/blocks/finished-block.tsx.txt`, `registry/optics/dist/blocks/finished-block.json`, `public/r/finished-block.json`

**Interfaces:**

- Consumes: `.chequered-line` from `app/globals.css`, `cn` from `@/lib/utils`, `mergeProps` from `@base-ui/react/merge-props`, `useRender` from `@base-ui/react/use-render`.
- Produces: Exports from `@/registry/optics/blocks/finished-block`:
  - `FinishedBlock(props: React.ComponentProps<"section">)`
  - `FinishedBlockHeader(props: FinishedBlockHeaderProps)` — defaults to `<h2>` via `useRender`
  - `FinishedBlockIcon(props: React.ComponentProps<"span">)` — renders crisp 16×16 inline checkered-flag SVG when `children` is omitted
  - `FinishedBlockTitle(props: React.ComponentProps<"span">)`
  - `FinishedBlockCount(props: React.ComponentProps<"span">)`
  - `FinishedBlockList(props: React.ComponentProps<"ul">)`
  - `FinishedBlockItem(props: FinishedBlockItemProps)` — renders `<li>` wrapping a `useRender` element (default `"div"`, supports `render={<a href="..." />}` or router `<Link />`)
  - `FinishedBlockHeaderProps`, `FinishedBlockItemProps`

- [ ] **Step 1: Create `registry/optics/blocks/finished-block.tsx`**

Implement the composable primitives with `data-slot` attributes and `.displayName` on each component:

- `FinishedBlock`: `<section data-slot="finished-block" className={cn("bg-card/60 border-border/80 relative overflow-hidden rounded-xl border", className)} {...props}>` containing `<div aria-hidden="true" data-slot="finished-block-strip" className="chequered-line border-border/70 box-content h-2 w-full border-b" />` and `<div data-slot="finished-block-body" className="space-y-1 px-4 pt-3.5 pb-2.5">{children}</div>`.
- `FinishedBlockHeader`: `useRender` with `defaultTagName: "h2"`, `data-slot="finished-block-header"`, classes `flex items-center gap-2 pb-1 text-base font-semibold`.
- `FinishedBlockIcon`: `<span data-slot="finished-block-icon" aria-hidden="true" className={cn("text-foreground inline-flex size-4 shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-4", className)} {...props}>`. When `children` is omitted, render an inline 16×16 `<svg viewBox="0 0 16 16" fill="currentColor">` checkered flag (crisp flag pole + alternating 3×2 checkered cloth grid).
- `FinishedBlockTitle`: `<span data-slot="finished-block-title" className={cn("min-w-0 truncate", className)} {...props} />`.
- `FinishedBlockCount`: `<span data-slot="finished-block-count" className={cn("text-muted-foreground text-sm font-normal tabular-nums", className)} {...props} />`.
- `FinishedBlockList`: `<ul data-slot="finished-block-list" className={cn("space-y-0.5", className)} {...props} />`.
- `FinishedBlockItem`: wraps the `useRender` output in `<li data-slot="finished-block-item">`. The inner `useRender` element defaults to `"div"` with `data-slot="finished-block-row"` and classes `hover:bg-accent/40 text-muted-foreground hover:text-foreground -mx-2 flex items-baseline gap-2 rounded-lg px-2 py-2 text-sm outline-none transition-colors`.

- [ ] **Step 2: Register `finished-block` in `registry.json`**

Add a registry item to `registry.json`:

- `name`: `"finished-block"`
- `type`: `"registry:block"`
- `title`: `"Finished Block"`
- `description`: `"A framed section for completed work, topped with a two-row racing finish strip and a high-contrast checkered-flag header."`
- `registryDependencies`: `["https://design.turbo-12f.ggff.net/r/utils.json"]`
- `dependencies`: `["@base-ui/react", "clsx", "tailwind-merge"]`
- `files`: `[{ "path": "registry/optics/blocks/finished-block.tsx", "type": "registry:block", "target": "components/optics/blocks/finished-block.tsx" }]`

- [ ] **Step 3: Run generation and registry build**

Run: `bun run generate && bun run registry:build`
Expected:

- `registry/optics/dist/blocks/finished-block.tsx.txt` created with `@/lib/utils` intact
- `registry/optics/dist/blocks/finished-block.json` created with extracted props
- `public/r/finished-block.json` created without errors

- [ ] **Step 4: Verify design rules, lint, and types**

Run: `bun run check && bun run check-types`
Expected: 0 lint/format errors, `Design check passed`, 0 TypeScript errors.

- [ ] **Step 5: Commit**

```bash
git add registry/optics/blocks/finished-block.tsx registry/optics/dist/blocks/ registry.json public/r/finished-block.json public/r/registry.json
git commit -m "feat(registry): add composable FinishedBlock block"
```

---

### Task 3: Add top-level Blocks section (`/blocks` and `/blocks/finished-block`) and wire navigation

**Files:**

- Create: `app/blocks/layout.tsx`
- Create: `app/blocks/page.tsx`
- Create: `app/blocks/finished-block/page.tsx`
- Modify: `app/layout-content.tsx`
- Modify: `app/command-dialog.tsx`
- Modify: `public/llms.txt`

**Interfaces:**

- Consumes: `FinishedBlock*` exports from `@/registry/optics/blocks/finished-block`, `generatedProps` from `@/registry/optics/dist/blocks/finished-block.json`, `componentCode` from `@/registry/optics/dist/blocks/finished-block.tsx.txt`, `ComponentConfig` from `@/app/components/layout`.
- Produces: Routes `/blocks` and `/blocks/finished-block`, sidebar navigation group `Blocks`, updated command-dialog icon mapping, and `llms.txt` entries.

- [ ] **Step 1: Create `app/blocks/layout.tsx` and `app/blocks/page.tsx`**

1. `app/blocks/layout.tsx`: `export { default } from "../components/layout";`
2. `app/blocks/page.tsx`: Overview page matching `app/ai-elements/page.tsx` layout (`Blocks` title, concise description, separator, and card list linking to `/blocks/finished-block`).

- [ ] **Step 2: Create `app/blocks/finished-block/page.tsx`**

Build a `"use client"` page using `ComponentConfig`:

- `FinishedBlockDemo`: renders a realistic `FinishedBlock` (`aria-labelledby="finished-block-demo-heading"`) with 4 completed turbo-12f work items (each showing a truncated title, project name badge/label, and `tabular-nums` relative timestamp), using `render={<a href="#finished-block-demo" onClick={(e) => e.preventDefault()} />}` on rows to demonstrate router-agnostic link composition, plus a compact toggle button (`Show all` / `Show 2`) so reviewers can see the count and list adapt cleanly.
- `content`: passes `demoComponent`, clean `imports` string, and `filename: "finished-block.tsx"`.
- `installation`: `componentName: "finished-block"`, `dependencies: "@base-ui/react"`, `manualFiles` pointing to `@/components/optics/blocks/finished-block.tsx`.
- `props`: `generatedProps`.

- [ ] **Step 3: Wire sidebar, command dialog, and `llms.txt`**

1. `app/layout-content.tsx`: Add a `Blocks` group right before `AI Elements` with:
   - `{ name: "Overview", href: "/blocks" }`
   - `{ name: "Finished Block", href: "/blocks/finished-block" }`
2. `app/command-dialog.tsx`: Add a `LayoutGrid` icon branch for `link.name === "Blocks"`.
3. `public/llms.txt`: Add a `## Blocks` section listing `[Overview](/blocks)` and `[Finished Block](/blocks/finished-block)`.

- [ ] **Step 4: Run full verification**

Run: `bun run check && bun run check-types && bun run build`
Expected:

- `vp check --deny-warnings` passes with 0 warnings/errors
- `bun run check:design` passes
- `tsc --noEmit` passes
- `next build` builds `/blocks` and `/blocks/finished-block` cleanly

- [ ] **Step 5: Commit**

```bash
git add app/blocks/ app/layout-content.tsx app/command-dialog.tsx public/llms.txt
git commit -m "feat(docs): add Blocks section and Finished Block page"
```
