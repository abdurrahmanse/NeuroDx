# Architecture

A modular monolith on the Next.js App Router.

```
app/            routes and API handlers (thin: compose modules)
  api/v1/       versioned HTTP API
modules/<name>/
  domain/       schemas, types, pure logic
  data/         repository interface and its implementation
  services/     use cases, caching
  api/ hooks/   browser-side calls and state
  ui/           components of this feature
  index.ts      public, safe for client code
  server.ts     public, server only
shared/         design system, layout, providers, HTTP helpers
content/        all site data
```

Dependencies point one way: `app → modules → shared / content`. ESLint enforces the module entry points.

## Adding a backend

- **Database or CMS behind this app:** write a new implementation of the module's repository interface in
  `data/` and export it in place of the static one. Pages, services and the API stay as they are.
- **Separate API server:** implement the repository with `fetch` for server rendering, and set
  `NEXT_PUBLIC_API_URL` for browser calls. Responses use `{ data }` or `{ error: { code, message } }`.
- Services cache for hours (`use cache`). Add `cacheTag` and `revalidateTag` when data becomes editable.
- The contact rate limit is held in memory. Move it to a shared store before running several instances.

## Research models

`modules/systems` draws the connected diagrams (cycle, map, funnel, loop, stack) from `content/`.
