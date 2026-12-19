<script setup lang="ts">
import { RouterView } from 'vue-router'
import { AppHeader } from '@/widgets/header'
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <main class="app-main">
      <RouterView v-slot="{ Component }">
        <KeepAlive include="RecipesPage">
          <component :is="Component" />
        </KeepAlive>
      </RouterView>
    </main>
  </div>
</template>
