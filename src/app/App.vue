<script setup lang="ts">
import { computed, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import Toast from 'primevue/toast'
import { usePreferencesStore } from '@/shared/config'
import { provideI18n } from '@/shared/lib'
import { createAppI18n, translateAppKey } from './providers/i18n'

const preferences = usePreferencesStore()
const route = useRoute()

provideI18n(createAppI18n(computed(() => preferences.language)))

watch(
  () => [preferences.language, route.meta.titleKey] as const,
  ([language, titleKey]) => {
    if (titleKey) {
      document.title = `${translateAppKey(language, titleKey)} | NOURISH`
    }
  },
)
</script>

<template>
  <Toast position="bottom-right" />
  <RouterView />
</template>
