<script setup lang="ts">
import { RecipeCard, type Recipe } from '@/entities/recipe'
import { useI18n } from '@/shared/lib'
import { AppPagination, StatusPanel } from '@/shared/ui'

withDefaults(
  defineProps<{
    recipes: Recipe[]
    loading: boolean
    error: string
    emptyMessage?: string
    favoriteIds: number[]
    page?: number
    pageCount?: number
  }>(),
  {
    page: 1,
    pageCount: 1,
  },
)

defineEmits<{
  retry: []
  open: [id: number]
  favorite: [id: number]
  prefetch: [id: number]
  selectTag: [tag: string]
  selectMealType: [mealType: string]
  pageChange: [page: number]
}>()

const { t } = useI18n()
</script>

<template>
  <div>
    <StatusPanel v-if="loading" type="loading" :message="t('loading')" />
    <StatusPanel
      v-else-if="error"
      type="error"
      :message="error"
      :retry-label="t('retry')"
      @retry="$emit('retry')"
    />
    <StatusPanel v-else-if="recipes.length === 0" type="empty" :message="emptyMessage ?? t('empty')" />
    <template v-else>
      <TransitionGroup name="recipe" tag="div" class="recipe-grid">
        <RecipeCard
          v-for="recipe in recipes"
          :key="recipe.id"
          :recipe="recipe"
          :favorite="favoriteIds.includes(recipe.id)"
          :view-label="t('viewRecipe')"
          :minutes-label="t('minutesShort')"
          :favorite-aria-label="t('addFavoriteAria')"
          :unfavorite-aria-label="t('removeFavoriteAria')"
          @open="$emit('open', $event)"
          @favorite="$emit('favorite', $event)"
          @prefetch="$emit('prefetch', $event)"
          @select-tag="$emit('selectTag', $event)"
          @select-meal-type="$emit('selectMealType', $event)"
        />
      </TransitionGroup>

      <AppPagination
        v-if="pageCount > 1"
        :page="page"
        :page-count="pageCount"
        :previous-label="t('previous')"
        :next-label="t('next')"
        :page-label="t('page')"
        :of-label="t('of')"
        :aria-label="t('paginationAria')"
        @change="$emit('pageChange', $event)"
      />
    </template>
  </div>
</template>
