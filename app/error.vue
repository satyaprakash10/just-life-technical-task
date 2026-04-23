<script setup lang="ts">
import { DEFAULT_SITE_NAME } from '~/config/site'

const props = defineProps<{
  error: {
    statusCode?: number
    statusMessage?: string
    message?: string
  }
}>()

const siteName = useRuntimeConfig().public.siteName ?? DEFAULT_SITE_NAME

const title = computed(() => {
  const code = props.error.statusCode
  if (code === 404) {
    return `Page not found — ${siteName}`
  }
  return `Something went wrong — ${siteName}`
})

const message = computed(() =>
  props.error.statusMessage
  ?? props.error.message
  ?? 'An unexpected error occurred.',
)

useHead({
  title,
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})

function handleError() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout name="default">
    <div class="error-page">
      <p class="error-page__code" aria-hidden="true">
        {{ error.statusCode ?? '!' }}
      </p>
      <h1 class="error-page__title">
        {{ error.statusCode === 404 ? 'Page not found' : 'We hit a snag' }}
      </h1>
      <p class="error-page__message">
        {{ message }}
      </p>
      <div class="error-page__actions">
        <button type="button" class="error-page__btn" @click="handleError">
          Back to home
        </button>
      </div>
    </div>
  </NuxtLayout>
</template>

<style lang="scss" scoped>
.error-page {
  max-width: 480px;
  margin: 0 auto;
  padding: 80px 16px;
  text-align: center;
}

.error-page__code {
  font-size: 4rem;
  font-weight: 800;
  color: #e94560;
  line-height: 1;
  margin-bottom: 16px;
}

.error-page__title {
  font-size: 1.5rem;
  color: #1a1a2e;
  margin-bottom: 8px;
}

.error-page__message {
  color: #6b7280;
  margin-bottom: 32px;
}

.error-page__btn {
  padding: 10px 24px;
  background-color: #1a1a2e;
  color: #ffffff;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #2d2d4e;
  }
}
</style>
