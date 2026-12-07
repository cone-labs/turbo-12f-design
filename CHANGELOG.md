# Changelog

Releases of [cone-labs/turbo-12f-design](https://github.com/cone-labs/turbo-12f-design), the design system of
turbo-12f. Versions follow [Semantic Versioning](https://semver.org/); before 1.0 a breaking change bumps the minor
number. Each version is a merge of `staging` into `main`, which deploys production once.

Add a line under `## Unreleased` in every pull request into `staging`. To release, run
`bun run release <patch|minor|major|x.y.z>` on a branch from `staging`: it renames that section to the new version and
date and bumps `version` in `package.json` and `packages/design/package.json` to match. Merge that pull request into
`staging`, then `staging` into `main`; the `Publish` workflow then publishes the package to npm.

## Unreleased

## 0.3.2 (2026-12-07)

### Added

- `@cone-labs/design` publishes to npm on its own: the `Publish` workflow runs on every push to `main` and publishes
  when npm doesn't have the version yet, through npm trusted publishing with provenance.

## 0.3.1 (2026-12-07)

### Added

- The home page shows both install paths, the `@cone-labs` shadcn registry and the `@cone-labs/design` npm package.

### Changed

- Transitions of layout properties (sidebar width and position, accordion, collapsible and code block height,
  scroll-area fades, navigation menu size and position) use the effects spring of their speed instead of a spatial
  one: no overshoot and about half the layout passes. `check:design` rejects a spatial spring on a layout property.
- The accordion's `--mask-stop` is registered with `inherits: false`, so animating it no longer restyles everything
  inside the panel on every frame.
- README restructured around installing and developing the design system.

## 0.3.0 (2026-12-07)

### Added

- npm package `@cone-labs/design`: every registry component, AI element and block as its own entry point, with
  `styles.css` (tokens, theme, racing utilities) and optional `fonts.css`.
- Registry items `use-hydrated` and `use-mobile`; `sidebar` now installs `use-mobile` instead of expecting it.
- Material 3 Expressive motion: six springs (spatial and effects at fast, default and slow) as `--motion-*` tokens,
  `spring-*` utilities and `spring()` for motion/react, shipped as the `motion` registry item and in
  `@cone-labs/design`. Every component uses them; a transition without one uses `effects-fast`.
- Pause animations button in the header and the `motion-pause` registry item (`MotionPauseToggle`,
  `motionPauseScript`).

### Changed

- The shadcn registry is `@cone-labs` (was `@optics`, which shadcn's public index resolves to upstream Optics).
  Components install into `components/cone-labs/`. Add `"@cone-labs": "https://design.turbo-12f.ggff.net/r/{name}.json"`
  under `registries` in `components.json`.
- The installation page covers both the shadcn CLI and npm.
- The kerb runs without end instead of four laps. It pauses while the pointer or focus is on it or its row, and with
  Pause animations (WCAG 2.2.2).

### Removed

- `--motion-ease-out`, `--motion-ease-in-out` and `--motion-ease-drawer`, and the `ease-out`, `ease-in-out` and
  `ease-drawer` overrides that mapped to them. Use a `spring-*` utility.
- `DialogPopup`'s `transitionPreset` prop: every dialog enters on `spring-spatial-default` and leaves on
  `spring-spatial-fast`.

### Fixed

- `shadcn add` copies every file an item imports: 14 items (`button`, `toast`, `textarea`, `timezone`, `calendar`, ...)
  were missing `registryDependencies`, and `card` and `field` were missing npm dependencies.
- Registry items pin their npm dependencies to the versions the docs site runs (`recharts@^2.15.4`,
  `@tanstack/react-table@^8.21.3`, ...). Unpinned, the CLI installed new majors that `chart`, `calendar`, `data-table`
  and `resizable` do not compile against. `check:design` now fails on either gap.
- `toast` typechecks under TypeScript 5.

## 0.2.0 (2026-12-07)

### Added

- Easing tokens `--motion-ease-out`, `--motion-ease-in-out` and `--motion-ease-drawer`, mapped onto Tailwind's
  `ease-out`, `ease-in-out` and `ease-drawer`. (#29)
- Button loading state; date-picker, calendar and timezone take a locale. (#10)
- Press feedback on `Toggle` and `ToggleGroup`, and fade-ins for `Confirmation` outcomes and other state changes that
  jumped. (#27)
- Docs shell: skip link, navigation landmark, focus moves to main on route change, current-page marker. (#14)
- `check:design` rejects `transition-all`, text under 12px and physical left/right utilities. (#19)
- `@cloudflare/oxlint-config` lint preset. (#23, #22)

### Changed

- `MultiSelect` is rebuilt on Base UI Select multiple; `Timezone` moves to Popover; star rating is a radio group;
  theme-switcher is a radio group. (#9, #10, #12)
- Checkbox, switch and radio render native buttons so a sibling `Label` names them; `Field` links errors and
  descriptions through `FieldControl`. (#10)
- Error and action toasts persist; both toast systems share labels, icons and timing. (#12)
- Modals enter at 250/150ms and popups at 150/100ms; tw-animate popups and Button use the `ease-out` token curve;
  Sheet uses `ease-drawer`. (#8, #29, #30)
- Sidebar toggles instantly on ⌘B / Ctrl+B and eases in-out on pointer; menu buttons transition colour only. (#31)
- The command palette, tabs and combobox popup appear at once; tooltips fade only. (#25)
- Foundations, patterns, collections, demos and resources docs match the shipped components and Next 16.
  (#15, #16, #17, #18)

### Fixed

- Tooltip and HoverCard close on Escape and blur; dialogs, sheets, drawers and the guided tour stay reachable at
  200% zoom and 320px. (#8)
- Menus and pickers are keyboard-operable and RTL-safe; inputs are 16px on mobile. (#9)
- Slider thumbs, star rating, toggles and calendars have accessible names, visible focus and non-colour states. (#10)
- Scroll areas, accordions, data tables, code blocks, charts and carousels stay focusable, readable and
  RTL-correct. (#11)
- PromptInput labels its textarea, blocks duplicate submits while streaming and announces status. (#13)
- Loaders pulse instead of spinning, sheets drop nested-depth movement and carousels jump between slides under
  reduced motion. (#12, #32, #34, #35)
- The duplicate-toast bounce restarts from its current position and ships with the component. (#33)
- The show-more mask cross-fades instead of taking 500ms per toggle. (#36)

### Removed

- The `zoom-subtle` keyframes and utility; `useToastBounce` replaces them. (#33)

## 0.1.0 (2026-12-07)

### Added

- turbo-12f design system forked from [Optics](https://github.com/huyhuyhuy8s/optics): foundations (colour, type,
  spacing, motion), patterns, brand kit and the Base UI component and AI Elements docs on Next.js 16, React 19 and
  Tailwind v4.
- Blocks section with the composable `FinishedBlock` registry item and its docs page. (#4, #5)
- Chequered-line utility and design token sync with the product's token file. (#2, #3)
- `check:design`, lint and type checks on pull requests.
