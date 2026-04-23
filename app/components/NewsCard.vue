<script setup lang="ts">
import type { Article } from '~/types/news'

defineProps<{
  article: Article
}>()
</script>

<template>
  <NuxtLink
    :to="`/article/${article.article_id}`"
    class="news-card"
    :prefetch="false"
  >
    <div class="news-card__image-wrap">
      <img
        v-if="article.image_url"
        :src="article.image_url"
        :alt="article.title ?? 'Article image'"
        class="news-card__image"
        loading="lazy"
        decoding="async"
        width="640"
        height="360"
      >
      <div v-else class="news-card__image-placeholder">
        <span class="news-card__image-placeholder-icon" aria-hidden="true">N</span>
      </div>
    </div>

    <div class="news-card__body">
      <div class="news-card__meta">
        <span class="news-card__source">{{ article.source_name }}</span>
        <span class="news-card__dot" aria-hidden="true">·</span>
        <time
          class="news-card__date"
          :datetime="article.pubDate"
        >{{ article.pubDate.slice(0, 10) }}</time>
      </div>
      <h2 class="news-card__title">{{ article.title }}</h2>
      <div class="news-card__categories">
        <span
          v-for="(cat, idx) in (article.category ?? []).slice(0, 2)"
          :key="`${cat}-${idx}`"
          class="news-card__category"
        >
          {{ cat }}
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.news-card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  transition: box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
  height: 100%;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
    border-color: #d1d5db;
  }
}

.news-card__image-wrap {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background-color: #f4f5f7;
  flex-shrink: 0;
}

.news-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  .news-card:hover & {
    transform: scale(1.03);
  }
}

.news-card__image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a1a2e 0%, #2d2d4e 100%);
}

.news-card__image-placeholder-icon {
  font-size: 2rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.15);
}

.news-card__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  flex: 1;
}

.news-card__meta {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

.news-card__source {
  font-size: 0.75rem;
  font-weight: 600;
  color: #e94560;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.news-card__dot {
  color: #9ca3af;
  font-size: 0.75rem;
}

.news-card__date {
  font-size: 0.75rem;
  color: #9ca3af;
}

.news-card__title {
  font-size: 1rem;
  font-weight: 600;
  color: #1a1a2e;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-card__categories {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  margin-top: auto;
}

.news-card__category {
  font-size: 0.75rem;
  color: #6b7280;
  background-color: #f4f5f7;
  padding: 2px 8px;
  border-radius: 6px;
  text-transform: capitalize;
}
</style>
