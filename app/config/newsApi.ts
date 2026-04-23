export const NEWS_FETCH_TIMEOUT_MS = 25_000

export const NEWS_INPUT_LIMITS = {
  q: 512,
  cursor: 512,
  category: 64,
  articleId: 128,
} as const

export function trimInput(value: unknown, max: number): string | undefined {
  if (typeof value !== 'string') {
    return undefined
  }
  const t = value.trim().slice(0, max)
  return t || undefined
}
