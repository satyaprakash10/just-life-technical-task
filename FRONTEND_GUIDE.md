# Frontend case study — how I approached this build

This is a short, plain-language walkthrough of what I built on the NewsHub task and why. It sits next to the technical `README.md`, which stays the “how to run it” reference. Think of this file as the story behind the code.

---

## What I was solving for

The brief was essentially: a Nuxt-based news experience that feels production-minded — clean structure, SSR done right, sensible data loading, SEO, resilience when APIs misbehave, and UX that doesn’t fall apart on mobile. I treated it as a case study, not a throwaway demo.

---

## How I structured the work

I split responsibilities so the app stays maintainable as it grows:

- **Pages** stay mostly presentational. They wire layout, loading states, and user actions.
- **Composables** (`useNewsList`, `useArticleDetail`, `useDebouncedRef`) hold the Vue/Nuxt data logic so I’m not burying behaviour in templates.
- **Services** (`app/services/news.ts`) are the only place the browser talks to our own `/api/news` endpoints — never straight to the vendor from components.
- **Server** (`server/api`, `server/utils`) owns the API key and the quirks of NewsData.io, so the client bundle doesn’t need secrets and we can normalize responses in one layer.

That separation is deliberate: it’s easier to test, swap providers, or onboard another developer later.

---

## API and resilience (the part I’m proudest of)

News APIs are messy in real life: timeouts, odd JSON, HTTP errors, or “success” bodies that are actually errors. I didn’t want a failed upstream call to white-screen SSR or break payload hydration.

So the server layer:

- Proxies everything through **`/api/news`**, with a **server-only env key** when you use `NUXT_NEWS_DATA_API_KEY`.
- Returns **consistent JSON** even when things go wrong — we map failures into a small `{ status: "error", message, results: [] }` shape the UI already knows how to show with retry.
- **Normalizes** vendor payloads so `results` is always what we expect (including when the vendor puts an error object where an array should be).
- **Sanitizes** query inputs (length limits on search, cursor, category, id) so bad input doesn’t amplify into weird edge cases.

One concrete gotcha we hit: NewsData does **not** allow the `id` parameter together with anything else (including `size`). That was causing 422s on article pages until we sent **only** `apikey` + `id` for single-article fetches. That kind of detail is exactly why the server layer exists.

---

## Data loading and Nuxt specifics

- I use **`useAsyncData`** with **stable, meaningful keys** — e.g. separate keys for home vs each category feed — so caches and payloads don’t get mixed up when you move between routes.
- **Search** is debounced so we’re not hammering the API on every keystroke.
- **Pagination** follows the provider’s cursor model (`nextPage`), with a small in-memory stack for prev/next — honest behaviour, and called out in the README.

For **routing strategy**, home uses **ISR** for a snappy cached first load; category and article routes use **SSR** so we avoid painful edge cases around ISR + dynamic segments and payload fetches on client navigation. That was a pragmatic trade-off, not ignorance of ISR.

---

## UX, accessibility, and mobile

- **Skeletons** instead of spinners for lists and the article shell.
- **Clear states**: loading, network error, “upstream said no”, empty results, retry.
- **Mobile navigation**: drawer with backdrop (click outside to close), escape to close, body scroll lock while open, and reduced motion respected where it matters.
- Basics like **skip link**, **semantic landmarks**, sensible **alt** and **datetime** on cards where it applied.

---

## SEO and polish

Dynamic **`useSeoMeta`** / **`useHead`** on list, category, and article routes, plus a **canonical** on the article view pointed at our URL. Global **`error.vue`** for a calmer failure surface than a raw stack trace.

---

## Performance mindset

I didn’t chase micro-optimizations for a demo, but I did avoid obvious waste: shared fetch options and timeouts, no redundant async chunks for a tiny pagination component, **`prefetch="false"`** on dense card grids so we don’t prefetch the world, and keeping the server response shape tight and predictable so the client doesn’t thrash.

---

## What I’d do next if this were a longer engagement

- **Monitoring**: structured logging or tracing on `/api/news` in production.
- **Images**: a real image pipeline (`@nuxt/image` or a CDN) once domains are known or proxied.
- **Testing**: contract tests for the NewsData adapter and a few E2E flows for search + article.
- **i18n or theming** only if the product asks for it — I’d keep scope honest until then.

---

## Closing thought

This repo is meant to read as something I’d be comfortable handing to a team: boring where it should be (boundaries, errors, config), and opinionated where it helps (resilience, keys, mobile nav). If you’re reading this as a hiring manager or tech lead, the code is the source of truth — this guide is just the human layer on top.
