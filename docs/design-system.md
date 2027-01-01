# Design system

One system built from four styles, used everywhere. Do not add a second way to show the same thing.

| Style         | Where it shows                                                                               |
| ------------- | -------------------------------------------------------------------------------------------- |
| Minimalism    | One hero and one section pattern, generous space, short pages                                |
| Brutalism     | `surface` utilities: 2px ink edges, hard offset shadows, pressable buttons, sticker eyebrows |
| Glassmorphism | Translucent `--card`, `glass` header and bands, blurred colour behind                        |
| Maximalism    | Oversized upper-case headings, gradient words, section hues, stripes, footer wordmark        |

- **Type:** Rajdhani, weights 600 (text) and 700 (headings, labels).
- **Colours:** white, ink black, signal red, a little amber (`shared/styles/tokens.css`). `data-tone` = `blush`, `ink` or `red` makes a colour block. No outlines: depth comes from soft shadows.
- **Utilities:** `surface`, `surface-lift`, `surface-sm`, `glass`, `display`, `label`, `gradient-text`.
- **Sections:** `PageHero`, `Section`, `FactList`, `CtaBand`.
- **Sliders:** each place has its own design: coverflow, tabs, deck, expanding panels and reveal list (`shared/ui/sliders`); scroll journey, stage stack, activity drum and note fan (in their modules).
- **Creative:** `Orbit`, `Tilt`, `StepRail`, `Pager`.
- **Icons:** Font Awesome via `shared/ui/icon.tsx`.
- **Motion** respects reduced-motion.
- **Transitions:** pages slide and wipe (`ViewTransition`), themes open from the toggle (`shared/styles/transitions.css`).
- **Navigation:** a top bar from 1024px up; below that an app-style bottom bar of icons (`shared/layout/mobile-nav.tsx`).
- **Screens:** checked at 320, 360, 390, 430, 768, 1024, 1440 and 1920px wide.
- **Extras:** custom scrollbar and pointer (`chrome.css`, `CursorTrail`), illustrated 404 and error pages.
