import { fetchLatestNews } from '~/services/news'
import { SEARCH_DEBOUNCE_MS } from '~/config/site'
import type { Article } from '~/types/news'

export interface UseNewsListOptions {
  category?: Ref<string | undefined>
}

export function useNewsList(options: UseNewsListOptions = {}) {
  const categoryRef = options.category ?? ref(undefined)

  const pageStack = ref<(string | null)[]>([null])
  const currentPageIndex = ref(0)
  const currentToken = computed(() => pageStack.value[currentPageIndex.value])

  const searchInput = ref('')
  const debouncedQuery = useDebouncedRef(searchInput, SEARCH_DEBOUNCE_MS)

  watch([debouncedQuery, categoryRef], () => {
    pageStack.value = [null]
    currentPageIndex.value = 0
  })

  const { data, status, error, refresh } = useAsyncData(
    () => `news-feed:${categoryRef.value ?? 'home'}`,
    () =>
      fetchLatestNews({
        page: currentToken.value,
        category: categoryRef.value,
        q: debouncedQuery.value.trim() || undefined,
      }),
    {
      watch: [currentToken, debouncedQuery, categoryRef],
    },
  )

  const articles = computed<Article[]>(() => {
    const res = data.value
    if (res?.status !== 'success' || !Array.isArray(res.results)) {
      return []
    }
    return res.results
  })

  const upstreamError = computed(() => {
    const d = data.value
    if (!d || status.value === 'pending') {
      return null
    }
    if (d.status !== 'success') {
      return d.message?.trim() || 'The news service could not return results.'
    }
    return null
  })

  const canGoNext = computed(() => !!data.value?.nextPage)
  const canGoPrev = computed(() => currentPageIndex.value > 0)

  function goNext() {
    const nextToken = data.value?.nextPage
    if (!nextToken) {
      return
    }
    if (currentPageIndex.value === pageStack.value.length - 1) {
      pageStack.value = [...pageStack.value, nextToken]
    }
    currentPageIndex.value++
  }

  function goPrev() {
    if (currentPageIndex.value > 0) {
      currentPageIndex.value--
    }
  }

  return {
    searchInput,
    debouncedQuery,
    articles,
    status,
    error,
    upstreamError,
    refresh,
    canGoNext,
    canGoPrev,
    goNext,
    goPrev,
  }
}
