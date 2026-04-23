import type { NewsApiResponse } from '~/types/news'
import { NEWS_FETCH_TIMEOUT_MS } from '~/config/newsApi'

export interface FetchLatestNewsParams {
  page?: string | null
  category?: string
  q?: string
}

const fetchOpts = {
  timeout: NEWS_FETCH_TIMEOUT_MS,
  retry: 0,
} as const

export async function fetchLatestNews(
  params: FetchLatestNewsParams,
): Promise<NewsApiResponse> {
  return $fetch<NewsApiResponse>('/api/news', {
    query: {
      page: params.page ?? undefined,
      category: params.category || undefined,
      q: params.q || undefined,
    },
    ...fetchOpts,
  })
}

export async function fetchArticleById(id: string): Promise<NewsApiResponse> {
  return $fetch<NewsApiResponse>(`/api/news/${encodeURIComponent(id)}`, fetchOpts)
}
