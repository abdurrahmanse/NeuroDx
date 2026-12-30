# Design system: minimal journal

Research is the subject; the interface stays out of its way.

- **Colour:** paper, ink, hairlines and one accent. Tokens are in `shared/styles/tokens.css`.
- **Type:** `display` (light serif) for headings, sans for reading, `label` (mono) for metadata.
- **Shape:** square panels with 1px rules. Circles only for buttons and graph nodes.
- **Classical details:** roman numerals and italic accents, used sparingly.
- **Motion explains:** the cycle shows order, links light up to show connection, scroll turns chapters.
  Every animation has a reduced-motion fallback.

## Research models

`modules/systems` holds the diagrams: cycle, map, funnel, loop and stack. Their wording is in
`content/systems.ts` and `content/process.ts`.
