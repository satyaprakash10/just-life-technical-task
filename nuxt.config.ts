export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: {
    enabled: process.env.NODE_ENV === 'development',
  },
  css: ['~/assets/styles/main.scss'],
  vite: {
    build: {
      sourcemap: process.env.NODE_ENV === 'development',
    },
  },
  runtimeConfig: {
    newsDataApiKey: '',
    public: {
      newsApiKey: '',
      newsPageSize: 10,
      siteName: 'NewsHub',
    },
  },
  routeRules: {
    '/': { isr: 60 },
    '/category/**': { ssr: true },
    '/article/**': { ssr: true },
  },
})
