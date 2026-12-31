# Architecture

A modular monolith on the Next.js App Router.

```
app/            routes and API handlers (thin: compose modules)
  api/v1/       the one server endpoint: the contact form
modules/<name>/
  domain/       schemas, types, pure logic
  data/         repository: local content or the API
  services/     use cases, caching
  api/          typed calls to the backend
  hooks/        mutations and UI state
  ui/           components of this feature
  index.ts      public, safe for client code
  server.ts     public, server only
shared/api/     Axios client, errors, endpoints, repository factory and query hooks
shared/server/  response and route-handler helpers
shared/         design system, layout, providers
content/        all site data
```

Dependencies point one way: `app → modules → shared / content`. ESLint enforces the module entry points.

## Data flow

```
page (server)  → service (cached) → repository → content/            (local, default)
                                               → resource API → client  (api)
component      → hook (TanStack Query) → resource API → Axios client
```

Every response is validated with the module's Zod schema, and every failure becomes an `ApiError`.

## Connecting a backend

1. Serve `GET /<resource>` and `GET /<resource>/:id` for `team`, `research`, `services`, `process`,
   `notes` and `publications`, plus `POST /contact`. Responses are `{ data }` or
   `{ error: { code, message } }`. Paths live in `shared/api/endpoints.ts`.
2. Set `NEXT_PUBLIC_API_URL` to the backend's absolute address (the build reads it too) and
   `NEXT_PUBLIC_DATA_SOURCE=api`.
3. Where the browser needs live data, call `useResourceList(memberApi)` or
   `useResourceItem(memberApi, id)`; use `useApiMutation` for writes.

- Services cache for hours (`use cache`). Add `cacheTag` and `revalidateTag` when data becomes editable.
- The contact rate limit is held in memory. Move it to a shared store before running several instances.

## Shared building blocks

Use these before writing a new one.

| Need                                                        | Use                                                 |
| ----------------------------------------------------------- | --------------------------------------------------- |
| A `[slug]` page: static params, metadata, previous and next | `shared/lib/detail-route.ts`                        |
| Bring an element in when it is first seen                   | `shared/ui/motion/enter.ts`                         |
| A tinted disc or tile around an icon                        | `shared/ui/icon-badge.tsx`                          |
| A slider that advances by itself, and its time bar          | `shared/ui/sliders/use-rotation.ts`, `progress.tsx` |
| Page title, description, canonical and share card           | `shared/lib/seo.ts`                                 |

## Research models

`modules/systems` draws the connected diagrams (map, funnel, loop, stack) from `content/`.
