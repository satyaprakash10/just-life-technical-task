import type { Article, NewsApiResponse } from '../../app/types/news'

export function newsSoftError(message: string): NewsApiResponse {
  return {
    status: 'error',
    totalResults: 0,
    results: [],
    nextPage: null,
    message,
  }
}

export function normalizeNewsApiPayload(raw: unknown): NewsApiResponse {
  if (!raw || typeof raw !== 'object') {
    return newsSoftError('Invalid response from news service.')
  }

  const o = raw as Record<string, unknown>
  const st = typeof o.status === 'string' ? o.status : 'error'

  if (st !== 'success') {
    let msg = 'The news service could not return results.'
    const resultsField = o.results
    if (resultsField && typeof resultsField === 'object' && resultsField !== null && 'message' in resultsField) {
      const m = (resultsField as { message?: unknown }).message
      if (typeof m === 'string' && m.trim()) {
        msg = m.trim()
      }
    }
    if (typeof o.message === 'string' && o.message.trim()) {
      msg = o.message.trim()
    }
    return newsSoftError(msg)
  }

  if (!Array.isArray(o.results)) {
    return newsSoftError('Unexpected news response shape.')
  }

  return {
    status: 'success',
    totalResults: typeof o.totalResults === 'number' ? o.totalResults : o.results.length,
    results: o.results as Article[],
    nextPage: typeof o.nextPage === 'string' ? o.nextPage : null,
  }
}

export function extractErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    return err.message
  }
  if (err && typeof err === 'object') {
    const o = err as { statusMessage?: string, message?: string, data?: unknown }
    if (typeof o.statusMessage === 'string' && o.statusMessage) {
      return o.statusMessage
    }
    if (typeof o.message === 'string' && o.message) {
      return o.message
    }
    const nested = extractNestedMessage(o.data)
    if (nested) {
      return nested
    }
  }
  return 'Something went wrong while loading news.'
}

function extractNestedMessage(data: unknown): string | null {
  if (!data || typeof data !== 'object') {
    return null
  }
  const d = data as Record<string, unknown>
  const results = d.results
  if (results && typeof results === 'object' && 'message' in results) {
    const m = (results as { message?: unknown }).message
    if (typeof m === 'string' && m) {
      return m
    }
  }
  if (typeof d.message === 'string' && d.message) {
    return d.message
  }
  return null
}
