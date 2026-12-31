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
  hooks/        queries, mutations and UI state
  ui/           components of this feature
  index.ts      public, safe for client code
  server.ts     public, server only
shared/api/     Axios client, errors, endpoints, repository and hook factories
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
3. Use the module hooks (`useMembers`, `usePublications`, …) where the browser needs live data, and
   `useApiMutation` for writes.

- Services cache for hours (`use cache`). Add `cacheTag` and `revalidateTag` when data becomes editable.
- The contact rate limit is held in memory. Move it to a shared store before running several instances.

## Research models

`modules/systems` draws the connected diagrams (map, funnel, loop, stack) from `content/`.
