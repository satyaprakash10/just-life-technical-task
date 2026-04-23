import type { NewsApiResponse } from '../../app/types/news'
import { NEWS_FETCH_TIMEOUT_MS } from '../../app/config/newsApi'

const NEWS_DATA_BASE = 'https://newsdata.io/api/1/latest'

export async function fetchFromNewsData(
  query: Record<string, string | undefined>,
): Promise<NewsApiResponse> {
  const config = useRuntimeConfig()
  const apiKey = config.newsDataApiKey || config.public.newsApiKey

  if (!apiKey) {
    return newsSoftError('News API key is not configured.')
  }

  const url = new URL(NEWS_DATA_BASE)
  url.searchParams.set('apikey', apiKey)

  const hasIdOnly = Boolean(query.id?.trim())

  if (!hasIdOnly) {
    url.searchParams.set('size', String(config.public.newsPageSize ?? 10))
  }

  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, value)
    }
  }

  try {
    const raw = await $fetch<unknown>(url.toString(), {
      timeout: NEWS_FETCH_TIMEOUT_MS,
      retry: 0,
    })
    return normalizeNewsApiPayload(raw)
  }
  catch (err: unknown) {
    return newsSoftError(extractErrorMessage(err))
  }
}
