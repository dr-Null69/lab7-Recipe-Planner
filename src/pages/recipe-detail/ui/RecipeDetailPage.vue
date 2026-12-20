<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import Button from 'primevue/button'
import { useToast } from 'primevue/usetoast'
import { useRecipeClientStore, useRecipeDetails } from '@/entities/recipe'
import { AddToMealPlanForm } from '@/features/add-to-meal-plan'
import { FavoriteButton } from '@/features/favorite-recipe'
import { useI18n } from '@/shared/lib'
import { AppTag, StatusPanel } from '@/shared/ui'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const { t } = useI18n()

const state = useRecipeDetails(() => Number(route.params.id))
const client = useRecipeClientStore()

function handleToggleFavorite() {
  const recipe = state.recipe.value
  if (!recipe) return
  const added = client.toggleFavorite(recipe.id)
  toast.add({
    severity: added ? 'success' : 'info',
    summary: t('toastFavoritesTitle'),
    detail: added ? t('addedToFavorites') : t('removedFromFavorites'),
    life: 2500,
  })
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
    <div class="detail-back">
      <Button
        type="button"
        icon="pi pi-arrow-left"
        severity="secondary"
        text
        rounded
        :label="t('backRecipes')"
        @click="router.push('/recipes')"
      />
    </div>

    <StatusPanel v-if="state.loading.value" type="loading" :message="t('loading')" />
    <StatusPanel
      v-else-if="state.error.value"
      type="error"
      :message="state.error.value"
      :retry-label="t('retry')"
      @retry="state.load"
    />

    <article v-else-if="state.recipe.value" class="recipe-detail">
      <div class="recipe-detail__visual">
        <img :src="state.recipe.value.image" :alt="state.recipe.value.name" />
      </div>

      <div class="recipe-detail__copy">
        <div class="recipe-detail__badges">
          <AppTag :label="state.recipe.value.cuisine" severity="success" />
          <AppTag
            v-for="meal in state.recipe.value.mealType"
            :key="`meal-${meal}`"
            :label="meal"
            severity="info"
            clickable
            @select="filterByMealType"
          />
          <AppTag
            v-for="tagItem in state.recipe.value.tags"
            :key="`tag-${tagItem}`"
            :label="tagItem"
            severity="secondary"
            clickable
            @select="filterByTag"
          />
        </div>

        <h1>{{ state.recipe.value.name }}</h1>
        <p>{{ state.recipe.value.description }}</p>

        <div class="recipe-detail__meta">
          <div>
            <strong>{{ state.recipe.value.totalTimeMinutes }}</strong>
            <span>{{ t('minutes') }}</span>
          </div>
          <div>
            <strong>{{ state.recipe.value.servings }}</strong>
            <span>{{ t('servings') }}</span>
          </div>
          <div>
            <strong>{{ state.recipe.value.rating }}</strong>
            <span>{{ t('rating') }}</span>
          </div>
          <div>
            <strong>{{ state.recipe.value.caloriesPerServing }}</strong>
            <span>{{ t('calories') }}</span>
          </div>
        </div>

        <FavoriteButton
          :active="client.isFavorite(state.recipe.value.id)"
          :label="t('saveRecipe')"
          :active-label="t('savedRecipe')"
          @toggle="handleToggleFavorite"
        />

        <AddToMealPlanForm
          :recipe-id="state.recipe.value.id"
          :recipe-name="state.recipe.value.name"
        />

        <div class="recipe-detail__lists">
          <section>
            <h2>{{ t('ingredients') }}</h2>
            <ul>
              <li v-for="item in state.recipe.value.ingredients" :key="item">{{ item }}</li>
            </ul>
          </section>
          <section>
            <h2>{{ t('instructions') }}</h2>
            <ol>
              <li v-for="item in state.recipe.value.instructions" :key="item">{{ item }}</li>
            </ol>
          </section>
        </div>
      </div>
    </article>
  </section>
</template>
