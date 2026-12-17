<script setup lang="ts">
import Tag from 'primevue/tag'

withDefaults(
  defineProps<{
    label: string
    severity?: 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast'
    clickable?: boolean
    active?: boolean
  }>(),
  {
    severity: 'secondary',
    clickable: false,
    active: false,
  },
)

defineEmits<{
  select: [label: string]
}>()
</script>

<template>
  <button
    v-if="clickable"
    type="button"
    class="app-tag-button"
    :class="{ 'app-tag-button--active': active }"
    :aria-pressed="active"
    @click="$emit('select', label)"
  >
    <Tag :value="label" :severity="active ? 'contrast' : severity" rounded />
  </button>
  <Tag v-else :value="label" :severity="severity" rounded />
</template>
