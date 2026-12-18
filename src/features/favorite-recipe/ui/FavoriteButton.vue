<script setup lang="ts">
import Button from 'primevue/button'

withDefaults(
  defineProps<{
    active: boolean
    label?: string
    activeLabel?: string
    compact?: boolean
    ariaLabel?: string
  }>(),
  {
    label: 'Save recipe',
    activeLabel: 'Saved',
    compact: false,
  },
)

defineEmits<{
  toggle: []
}>()
</script>

<template>
  <Button
    type="button"
    :icon="active ? 'pi pi-heart-fill' : 'pi pi-heart'"
    :label="compact ? undefined : active ? activeLabel : label"
    :severity="active ? 'contrast' : 'secondary'"
    :outlined="!active"
    rounded
    :aria-pressed="active"
    :aria-label="ariaLabel ?? (active ? activeLabel : label)"
    @click="$emit('toggle')"
  />
</template>
