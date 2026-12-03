# Finished Block Design

## Intent & Why

Add a top-level **Blocks** section to `turbo-12f-design` starting with **Finished Block**, bringing the framed "Finished" section from `cone-labs/turbo-12f#46` into the design system as a reusable, installable block. It gives completed/history lists clear visual separation from active work via a subtle 2-row `.chequered-line` racing finish strip, a high-contrast checkered-flag header with item count, and muted rows.

## Goals

- Introduce a **Blocks** section in `turbo-12f-design` (`/blocks` overview + `/blocks/finished-block`), mirroring the **AI Elements** structure (`app/blocks/layout.tsx`, sidebar group in `app/layout-content.tsx`, `public/llms.txt`).
- Ship `registry/optics/blocks/finished-block.tsx` registered in `registry.json` (`type: "registry:block"`, name `block-finished` or `finished-block` — see below) and synced via `bun run generate` (`sync-source-files.ts` + `extract-props.ts`).
- Sync the racing finish CSS utilities in `app/globals.css` with PR #46: bump `.chequered` from 7% to 18% and add `.chequered-line` (26%, `0.5rem 0.5rem`), and update `/foundations/racing` to document both.

## Non-Goals

- Do not add `@phosphor-icons/react` as a dependency.
- Do not couple `FinishedBlock` to any specific router (`next/link` or `react-router`).
- Do not refactor unrelated pages (`Urgent first`, `All Projects` layout dividers, or heatmaps).

## Constraints

- Must pass `bun run check` (`vp check --deny-warnings` + `bun run check:design`), `bun run check-types`, and `bun run build`.
- All styling must use design-system tokens only (no palette classes, raw colours, `font-bold`, `uppercase`, or emoji).
- Must work cleanly in both dark and light themes and respect focus-visible outlines from `app/globals.css`.

## Approaches Considered

1. **Composable primitives (Chosen):** `FinishedBlock`, `FinishedBlockHeader`, `FinishedBlockTitle`, `FinishedBlockCount`, `FinishedBlockList`, `FinishedBlockItem` (plus `FinishedBlockIcon` defaulting to a crisp inline checkered-flag SVG). Matches Optics conventions (`Card`, `Task`, `Queue`, `Marker`), keeps rows router-agnostic via Base UI `useRender` or native elements, and lets consumers compose custom metadata (project label, relative time, badges).
2. **Data-driven single component:** `<FinishedBlock title="Finished" items={[...]} />`. Concise for one fixed row shape, but couples callers to a rigid schema and `<a href>` unless escape-hatch render props are added.

## Decided Design

- **Section & Routing:**
  - Sidebar group `Blocks` in `app/layout-content.tsx` (placed before `AI Elements` / `Components`) with `Overview` (`/blocks`) and `Finished Block` (`/blocks/finished-block`).
  - `app/blocks/layout.tsx` re-exports `../components/layout` (`ComponentConfig`).
  - `app/blocks/page.tsx` lists blocks in the same card-list format as `app/ai-elements/page.tsx`.
  - `app/blocks/finished-block/page.tsx` renders an interactive live demo (populated list + toggleable empty/compact state or row count) using `ComponentConfig`, with generated source code, installation guide, and props table.
- **Component Structure (`registry/optics/blocks/finished-block.tsx`):**
  - `FinishedBlock`: `<section>` container (`bg-card/60 border-border/80 relative overflow-hidden rounded-xl border`), renders the top `<div aria-hidden className="chequered-line border-border/70 box-content h-2 w-full border-b" />` and inner padded wrapper (`space-y-1 px-4 pt-3.5 pb-2.5`).
  - `FinishedBlockHeader`: heading row (`flex items-center gap-2 pb-1 text-base font-semibold`), defaults to `<h2>` (configurable via `render` or heading element).
  - `FinishedBlockIcon`: crisp 16×16 inline checkered-flag SVG (`text-foreground size-4 shrink-0`, `aria-hidden`), overridable via `children`.
  - `FinishedBlockTitle`: title slot.
  - `FinishedBlockCount`: muted tabular count (`text-muted-foreground text-sm font-normal tabular-nums`).
  - `FinishedBlockList`: `<ul>` list wrapper (`divide-y divide-border/50` or clean stacked list matching PR #46's `Rows`).
  - `FinishedBlockItem`: `<li>` + row container (`hover:bg-accent/40 text-muted-foreground hover:text-foreground -mx-2 flex items-baseline gap-2 rounded-lg px-2 py-2 text-sm outline-none`) supporting Base UI `useRender` so callers can pass `render={<a href="..." />}` or `render={<Link ... />}` seamlessly.
- **CSS & Foundations Sync:**
  - `app/globals.css`: update `@utility chequered` to `repeating-conic-gradient` at 18%, add `@utility chequered-line` at 26% with `0.5rem 0.5rem` tile.
  - `app/foundations/racing/page.tsx`: add `chequered-line` to the cues table/specimens and update the 7% note to 18% / 26%.

## Left to the Builder

- Exact registry item name in `registry.json` (`finished-block`) and `public/r/` build check if applicable.
- Exact SVG path geometry for the checkered-flag icon so it renders sharply at 16×16 in dark and light themes.
- Realistic demo data for `/blocks/finished-block` matching turbo-12f domain terminology (tasks/PRs, project name, relative timestamps).
