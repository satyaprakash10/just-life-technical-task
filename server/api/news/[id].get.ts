import type { NewsApiResponse } from '../../../app/types/news'
import { NEWS_INPUT_LIMITS, trimInput } from '../../../app/config/newsApi'

export default defineEventHandler(async (event): Promise<NewsApiResponse> => {
  const id = trimInput(event.context.params?.id, NEWS_INPUT_LIMITS.articleId)

  if (!id) {
    return newsSoftError('Missing article id')
  }

  return await fetchFromNewsData({ id })
})
