import { fetchArticleById } from '~/services/news'
import type { Article } from '~/types/news'

export function useArticleDetail(articleId: Ref<string>) {
  const { data, status, error, refresh } = useAsyncData(
    () => `article:${articleId.value}`,
    () => fetchArticleById(articleId.value),
  )

  const article = computed<Article | null>(() => {
    const res = data.value
    if (res?.status !== 'success' || !Array.isArray(res.results) || !res.results.length) {
      return null
    }
    return res.results[0] ?? null
  })

  const upstreamError = computed(() => {
    const res = data.value
    if (!res || status.value === 'pending') {
      return null
    }
    if (res.status !== 'success') {
      return res.message?.trim() || 'Could not load this article.'
    }
    return null
  })

  const notFound = computed(() => {
    const res = data.value
    if (status.value === 'pending' || error.value) {
      return false
    }
    if (res?.status !== 'success') {
      return false
    }
    return !res.results?.length
  })

  return {
    article,
    status,
    error,
    upstreamError,
    notFound,
    refresh,
  }
}
