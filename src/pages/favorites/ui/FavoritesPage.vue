<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useFavoriteRecipes, useRecipeClientStore } from '@/entities/recipe'
import { useI18n } from '@/shared/lib'
import { PageHeader } from '@/shared/ui'
import { RecipeList } from '@/widgets/recipe-list'

const router = useRouter()
const toast = useToast()
const client = useRecipeClientStore()
const { t } = useI18n()

const state = useFavoriteRecipes(() => client.favorites)

function handleToggleFavorite(id: number) {
  const added = client.toggleFavorite(id)
  toast.add({
    severity: added ? 'success' : 'info',
    summary: t('toastFavoritesTitle'),
    detail: added ? t('addedToFavorites') : t('removedFromFavorites'),
    life: 2500,
  })
}

function openRecipe(id: number) {
  void router.push(`/recipes/${id}`)
}

function filterByTag(tag: string) {
  void router.push({ path: '/recipes', query: { tag } })
}

function filterByMealType(mealType: string) {
  void router.push({ path: '/recipes', query: { mealType } })
}
</script>

<template>
  <section class="page">
    <PageHeader :eyebrow="t('savedCollection')" :title="t('favoriteRecipes')">
      <span class="result-count">{{ client.favorites.length }} {{ t('recipesCount') }}</span>
    </PageHeader>

    <RecipeList
      :recipes="state.recipes.value"
      :loading="state.loading.value"
      :error="state.error.value"
      :empty-message="t('noFavorites')"
      :favorite-ids="client.favorites"
      @retry="state.load"
      @open="openRecipe"
      @favorite="handleToggleFavorite"
      @select-tag="filterByTag"
      @select-meal-type="filterByMealType"
    />
  </section>
</template>
