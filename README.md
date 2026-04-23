# NewsHub

News website built with **Nuxt 4**, **TypeScript**, and **SCSS**. Articles come from [NewsData.io](https://newsdata.io). Pagination uses their cursor token (`nextPage`), not page numbers.

## Requirements

- Node.js 20+
- A [NewsData.io](https://newsdata.io) API key (free tier is enough)

## Getting started

```bash
npm install
cp .env.example .env
```

Edit `.env` and set your key (recommended: server-only):

```
NUXT_NEWS_DATA_API_KEY=your_key_here
```

All browser requests go through **`/api/news`** Nitro routes, so the key is **not** bundled in the client when you use `NUXT_NEWS_DATA_API_KEY`.

```bash
npm run dev
```

App runs at `http://localhost:3000`.

## Scripts

|                    |                                                      |
| ------------------ | ---------------------------------------------------- |
| `npm run dev`      | Dev server                                           |
| `npm run build`    | Production build                                     |
| `npm run preview`  | Preview production build                             |
| `npm run generate` | Static generation (see Nuxt / hosting notes for ISR) |

## Structure

```
app/
├── assets/styles/       Global styles
├── components/          AppNavbar, NewsCard, ThePagination
├── composables/         useNewsList, useArticleDetail, useDebouncedRef
├── config/              site.ts, newsApi.ts (shared limits & timeouts)
├── layouts/             default.vue
├── pages/               index, category/[slug], article/[id], news/[id] (redirect)
├── services/            news.ts — $fetch to /api/news
└── types/               news.ts
server/
├── api/news/            GET index (list), GET [id] (article)
└── utils/               newsData.ts, newsSoftError.ts — upstream client + resilient JSON
```

## Behavior

- **Home** (`/`): latest news, debounced search, prev/next pagination (cursor stack; stack resets on refresh).
- **Categories** (`/category/:slug`): same list UX with a category filter; invalid slugs return **404** (`definePageMeta` validation).
- **Article** (`/article/:id`): detail + SEO; legacy `/news/:id` redirects to `/article/:id`.
- **Rendering**: `/` uses **ISR** (60s). Category and article routes use **SSR** so client navigations stay reliable with Nuxt’s payload extraction (avoids known ISR + dynamic-segment edge cases).
- **Errors (resilient API)**: Nitro always responds with **HTTP 200** and a typed JSON body. Upstream failures, timeouts, non-JSON shapes, and NewsData error payloads are normalized to `{ status: "error", message, results: [] }` so SSR and `_payload.json` never hard-crash. List queries are **sanitized** (length limits on `q`, cursor `page`, `category`, and article `id`). Client transport failures (offline, aborted requests) still set `useAsyncData`’s `error` / `status` and use the same retry UI.

## Scope (assessment / README)

- **Login / authentication** is **not** part of the README or required feature set; there is no auth flow in this repo.
- Deliverables are: news listing, category filter, article detail, pagination, search, SEO basics, and resilient API handling.

## Notes

- Article-by-id requests use NewsData’s **`latest`** endpoint with **only** `apikey` and `id`. Combining `id` with `size` or any other filter returns **422** (`TooManyFilter`); the server layer follows that rule.
- On the free tier, some fields (`content`, `sentiment`, `ai_*`) are unavailable. The detail page focuses on `title`, `description`, `image_url`, and link-out to the source.
- **Latest** covers roughly the **past 48 hours**; older `article_id` values may not resolve on the free plan (archive is paid).
- Keep real keys in **`.env`** only (see `.gitignore`). Use **`.env.example`** for placeholders, not real secrets.
- Production builds omit **client sourcemaps** by default (`vite.build.sourcemap`) for a leaner deploy. `npm run build` may still print one **Nuxt core** line about the module-preload polyfill and sourcemaps; it is not emitted by this app’s code and can be ignored unless you patch Nuxt.
