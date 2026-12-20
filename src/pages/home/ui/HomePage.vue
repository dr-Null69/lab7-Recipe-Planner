<script setup lang="ts">
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import { useMealPlanStore } from '@/entities/meal-plan'
import { useRecipeClientStore } from '@/entities/recipe'
import { useI18n } from '@/shared/lib'
import { AppTag } from '@/shared/ui'

const QUICK_MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert'] as const

const router = useRouter()
const { t } = useI18n()
const recipes = useRecipeClientStore()
const plan = useMealPlanStore()

function openMealType(mealType: string) {
  void router.push({ path: '/recipes', query: { mealType } })
}
</script>

<template>
  <section class="home page">
    <div class="home__copy">
      <span class="eyebrow">{{ t('planWithFlavor') }}</span>
      <h1>{{ t('makeEveryMeal') }}</h1>
      <p>{{ t('homeDescription') }}</p>

      <div class="home__actions">
        <Button
          type="button"
          icon="pi pi-compass"
          rounded
          size="large"
          :label="t('exploreRecipes')"
          @click="router.push('/recipes')"
        />
        <Button
          type="button"
          icon="pi pi-calendar"
          severity="secondary"
          outlined
          rounded
          size="large"
          :label="t('mealPlan')"
          @click="router.push('/meal-plan')"
        />
      </div>

      <div class="home__quick-filters">
        <span class="home__quick-label">{{ t('quickMealTypes') }}</span>
        <div class="home__chips">
          <AppTag
            v-for="item in QUICK_MEAL_TYPES"
            :key="item"
            :label="t(`mealType.${item}`)"
            severity="info"
            clickable
            @select="openMealType(item)"
          />
        </div>
      </div>
    </div>

    <aside class="home__stats" :aria-label="t('recipeSummaryAria')">
      <div>
        <strong>{{ recipes.favorites.length }}</strong>
        <span>{{ t('savedRecipes') }}</span>
      </div>
      <div>
        <strong>{{ plan.meals.length }}</strong>
        <span>{{ t('mealsPlanned') }}</span>
      </div>
    </aside>
  </section>
</template>
