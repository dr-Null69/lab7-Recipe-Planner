<script setup lang="ts">
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import { useToast } from 'primevue/usetoast'
import { MEAL_TYPES, useRecipeClientStore, useRecipes } from '@/entities/recipe'
import { RecipeFilters } from '@/features/recipe-filters'
import { useI18n } from '@/shared/lib'
import { PageHeader } from '@/shared/ui'
import { RecipeList } from '@/widgets/recipe-list'

defineOptions({ name: 'RecipesPage' })

const router = useRouter()
const toast = useToast()
const client = useRecipeClientStore()
const state = useRecipes()
const { t } = useI18n()

function openRecipe(id: number) {
  void router.push(`/recipes/${id}`)
}

function handleToggleFavorite(id: number) {
  const added = client.toggleFavorite(id)
  toast.add({
    severity: added ? 'success' : 'info',
    summary: t('toastFavoritesTitle'),
    detail: added ? t('addedToFavorites') : t('removedFromFavorites'),
    life: 2500,
  })
}

function handleSelectTag(tag: string) {
  state.tag.value = tag
}

function handleSelectMealType(mealType: string) {
  state.mealType.value = mealType
}
</script>

<template>
  <section class="page">
    <PageHeader :eyebrow="t('recipeLibrary')" :title="t('findFavorite')">
      <span class="result-count">{{ state.total.value }} {{ t('recipesCount') }}</span>
    </PageHeader>

    <div v-if="state.tagsError.value" class="inline-warning" role="alert">
      <span>{{ t('tagsLoadError') }}</span>
      <Button
        type="button"
        icon="pi pi-refresh"
        severity="secondary"
        text
        size="small"
        :label="t('retry')"
        @click="state.loadTags"
      />
    </div>

    <RecipeFilters
      v-model:search="state.search.value"
      v-model:tag="state.tag.value"
      v-model:meal-type="state.mealType.value"
      v-model:sort="state.sort.value"
      :tags="state.tags.value"
      :tags-loading="state.tagsLoading.value"
      :meal-types="MEAL_TYPES"
      :has-active-filters="state.hasActiveFilters.value"
      @reset="state.resetFilters"
    />

    <RecipeList
      :recipes="state.items.value"
      :loading="state.loading.value"
      :error="state.error.value"
      :empty-message="t('noFilters')"
      :favorite-ids="client.favorites"
      :page="state.page.value"
      :page-count="state.pageCount.value"
      @retry="state.load"
      @open="openRecipe"
      @favorite="handleToggleFavorite"
      @prefetch="state.prefetchRecipe"
      @select-tag="handleSelectTag"
      @select-meal-type="handleSelectMealType"
      @page-change="state.page.value = $event"
    />
  </section>
</template>
