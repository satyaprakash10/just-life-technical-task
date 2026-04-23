import type { NewsApiResponse } from '../../../app/types/news'
import { NEWS_INPUT_LIMITS, trimInput } from '../../../app/config/newsApi'

export default defineEventHandler(async (event): Promise<NewsApiResponse> => {
  const q = getQuery(event)
  const page = trimInput(q.page, NEWS_INPUT_LIMITS.cursor)
  const categoryRaw = trimInput(q.category, NEWS_INPUT_LIMITS.category)
  const category = categoryRaw?.toLowerCase()
  const search = trimInput(q.q, NEWS_INPUT_LIMITS.q)

  return await fetchFromNewsData({
    ...(page ? { page } : {}),
    ...(category ? { category } : {}),
    ...(search ? { q: search } : {}),
  })
})
