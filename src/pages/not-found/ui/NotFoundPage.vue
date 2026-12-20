<script setup lang="ts">
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import { useI18n } from '@/shared/lib'

const router = useRouter()
const { t } = useI18n()
</script>

<template>
  <section class="page not-found">
    <span>404</span>
    <h1>{{ t('notFoundTitle') }}</h1>
    <Button
      type="button"
      icon="pi pi-home"
      rounded
      size="large"
      :label="t('returnHome')"
      @click="router.push('/')"
    />
  </section>
</template>
