<script setup lang="ts">
import ThePagination from '~/components/ThePagination.vue'
import { DEFAULT_SITE_NAME, NEWS_CATEGORIES } from '~/config/site'

definePageMeta({
  validate(route) {
    const s = route.params.slug
    return typeof s === 'string' && NEWS_CATEGORIES.some(c => c.slug === s)
  },
})

const route = useRoute()

const slug = computed(() => route.params.slug as string)

const {
  articles,
  status,
  error,
  upstreamError,
  refresh,
  canGoNext,
  canGoPrev,
  goNext,
  goPrev,
} = useNewsList({ category: slug })

const categoryLabel = computed(() =>
  NEWS_CATEGORIES.find(c => c.slug === slug.value)?.label ?? slug.value,
)

const siteName = useRuntimeConfig().public.siteName ?? DEFAULT_SITE_NAME

useSeoMeta({
  title: () => `${categoryLabel.value} — ${siteName}`,
  description: () => `Latest ${categoryLabel.value.toLowerCase()} news and analysis.`,
  ogTitle: () => `${categoryLabel.value} — ${siteName}`,
  ogDescription: () => `Latest ${categoryLabel.value.toLowerCase()} news and analysis.`,
})

</script>

<template>
  <div class="news-list">
    <div class="news-list__header">
      <h1 class="news-list__title">
        {{ categoryLabel }}
      </h1>
      <p class="news-list__subtitle">
        Curated stories in this topic
      </p>
    </div>

    <div v-if="status === 'pending'" class="news-list__loader">
      <div class="news-list__loader-grid" aria-hidden="true">
        <div v-for="n in 10" :key="`sk-${n}`" class="skeleton-card" />
      </div>
    </div>

    <div v-else-if="status === 'error' || error" class="news-list__fallback">
      <p class="news-list__fallback-text">
        We couldn’t load this category.
      </p>
      <button type="button" class="news-list__retry" @click="refresh">
        Try again
      </button>
    </div>

    <div v-else-if="upstreamError" class="news-list__fallback">
      <p class="news-list__fallback-text">
        {{ upstreamError }}
      </p>
      <button type="button" class="news-list__retry" @click="refresh">
        Try again
      </button>
    </div>

    <div v-else-if="articles.length === 0" class="news-list__empty">
      <p>No stories in this category right now.</p>
    </div>

    <div v-else>
      <div class="news-list__grid">
        <NewsCard
          v-for="article in articles"
          :key="article.article_id"
          :article="article"
        />
      </div>

      <ThePagination
        :can-go-prev="canGoPrev"
        :can-go-next="canGoNext"
        @prev="goPrev"
        @next="goNext"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.news-list__header {
  margin-bottom: 40px;
}

.news-list__title {
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: -0.02em;

  @media (max-width: 640px) {
    font-size: 1.5rem;
  }
}

.news-list__subtitle {
  margin-top: 4px;
  font-size: 1rem;
  color: #6b7280;
}

.news-list__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
}

.news-list__loader-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
}

.skeleton-card {
  height: 340px;
  border-radius: 12px;
  background: linear-gradient(90deg, #e5e7eb 25%, #eceff1 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

.news-list__fallback,
.news-list__empty {
  text-align: center;
  padding: 64px 16px;
  color: #6b7280;
}

.news-list__fallback-text {
  margin-bottom: 16px;
}

.news-list__retry {
  padding: 8px 24px;
  background-color: #1a1a2e;
  color: #ffffff;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #2d2d4e;
  }
}
</style>
