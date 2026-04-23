<script setup lang="ts">
import ThePagination from '~/components/ThePagination.vue'
import { DEFAULT_SITE_NAME } from '~/config/site'

const {
  searchInput,
  articles,
  status,
  error,
  upstreamError,
  refresh,
  canGoNext,
  canGoPrev,
  goNext,
  goPrev,
} = useNewsList()

const siteName = useRuntimeConfig().public.siteName ?? DEFAULT_SITE_NAME

useSeoMeta({
  title: `${siteName} — Latest News`,
  description: 'Stay up to date with the latest news from around the world.',
  ogTitle: `${siteName} — Latest News`,
  ogDescription: 'Stay up to date with the latest news from around the world.',
})

</script>

<template>
  <div class="news-list">
    <div class="news-list__header">
      <h1 class="news-list__title">
        Latest News
      </h1>
      <p class="news-list__subtitle">
        Stories from around the world, updated in real time
      </p>

      <label class="news-list__search">
        <span class="visually-hidden">Search articles</span>
        <input
          v-model="searchInput"
          type="search"
          name="q"
          class="news-list__search-input"
          placeholder="Search headlines…"
          autocomplete="off"
          enterkeyhint="search"
        >
      </label>
    </div>

    <div v-if="status === 'pending'" class="news-list__loader">
      <div class="news-list__loader-grid" aria-hidden="true">
        <div v-for="n in 10" :key="`sk-${n}`" class="skeleton-card" />
      </div>
    </div>

    <div v-else-if="status === 'error' || error" class="news-list__fallback">
      <p class="news-list__fallback-text">
        We couldn’t load articles right now.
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
      <p>No stories match your filters.</p>
      <p class="news-list__empty-hint">
        Try another search or browse a category from the menu.
      </p>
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

.news-list__search {
  display: block;
  margin-top: 20px;
  max-width: 420px;
}

.news-list__search-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  background: #ffffff;

  &:focus {
    outline: 2px solid #e94560;
    outline-offset: 2px;
  }
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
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

.news-list__empty-hint {
  margin-top: 8px;
  font-size: 0.875rem;
}
</style>
