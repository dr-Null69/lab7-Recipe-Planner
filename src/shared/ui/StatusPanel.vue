<script setup lang="ts">
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'

withDefaults(
  defineProps<{
    type: 'loading' | 'error' | 'empty'
    message?: string
    retryLabel?: string
  }>(),
  {
    retryLabel: 'Try again',
  },
)

defineEmits<{
  retry: []
}>()
</script>

<template>
  <div
    class="status-panel"
    :class="`status-panel--${type}`"
    :role="type === 'error' ? 'alert' : 'status'"
    :aria-live="type === 'error' ? 'assertive' : 'polite'"
  >
    <ProgressSpinner
      v-if="type === 'loading'"
      style="width: 40px; height: 40px"
      :stroke-width="4"
      aria-label="Loading"
    />
    <i v-else-if="type === 'error'" class="pi pi-exclamation-triangle status-panel__icon" aria-hidden="true" />
    <i v-else class="pi pi-inbox status-panel__icon" aria-hidden="true" />
    <p v-if="message">{{ message }}</p>
    <Button
      v-if="type === 'error'"
      type="button"
      icon="pi pi-refresh"
      severity="secondary"
      outlined
      rounded
      :label="retryLabel"
      @click="$emit('retry')"
    />
  </div>
</template>
