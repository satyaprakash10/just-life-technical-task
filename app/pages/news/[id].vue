<script setup lang="ts">
const route = useRoute()
const id = route.params.id as string

await navigateTo(`/article/${id}`, { replace: true, redirectCode: 301 })
</script>

<template>
  <div />
</template>
