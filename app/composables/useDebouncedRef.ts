export function useDebouncedRef<T>(source: Ref<T>, delayMs: number): Ref<T> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(
    source,
    (value) => {
      if (timer) {
        clearTimeout(timer)
      }
      timer = setTimeout(() => {
        debounced.value = value
        timer = undefined
      }, delayMs)
    },
    { flush: 'post' },
  )

  return debounced
}
