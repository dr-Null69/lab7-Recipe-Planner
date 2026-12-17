<script setup lang="ts">
import Button from 'primevue/button'

withDefaults(
  defineProps<{
    page: number
    pageCount: number
    previousLabel?: string
    nextLabel?: string
    pageLabel?: string
    ofLabel?: string
    ariaLabel?: string
  }>(),
  {
    previousLabel: 'Previous',
    nextLabel: 'Next',
    pageLabel: 'Page',
    ofLabel: 'of',
    ariaLabel: 'Pagination',
  },
)

defineEmits<{
  change: [page: number]
}>()
</script>

<template>
  <nav v-if="pageCount > 1" class="pagination" :aria-label="ariaLabel">
    <Button
      type="button"
      icon="pi pi-chevron-left"
      severity="secondary"
      outlined
      rounded
      :label="previousLabel"
      :disabled="page <= 1"
      @click="$emit('change', page - 1)"
    />
    <span class="pagination__info">{{ pageLabel }} {{ page }} {{ ofLabel }} {{ pageCount }}</span>
    <Button
      type="button"
      icon="pi pi-chevron-right"
      icon-pos="right"
      severity="secondary"
      outlined
      rounded
      :label="nextLabel"
      :disabled="page >= pageCount"
      @click="$emit('change', page + 1)"
    />
  </nav>
</template>
