<script setup lang="ts">
import { watch } from 'vue'
import { RouterLink } from 'vue-router'
import Badge from 'primevue/badge'
import Button from 'primevue/button'
import { useMealPlanStore } from '@/entities/meal-plan'
import { useRecipeClientStore } from '@/entities/recipe'
import { usePreferencesStore } from '@/shared/config'
import { useI18n } from '@/shared/lib'

const preferences = usePreferencesStore()
const recipes = useRecipeClientStore()
const mealPlan = useMealPlanStore()
const { t } = useI18n()

watch(
  () => preferences.theme,
  (theme) => {
    document.documentElement.dataset.theme = theme
  },
  { immediate: true },
)

watch(
  () => preferences.language,
  (language) => {
    document.documentElement.lang = language
  },
  { immediate: true },
)
</script>

<template>
  <header class="topbar">
    <RouterLink class="brand" to="/">
      <span class="brand__mark" aria-hidden="true">N</span>
      <span>NOURISH</span>
    </RouterLink>

    <nav class="topbar__nav" :aria-label="t('mainNavAria')">
      <RouterLink to="/recipes">{{ t('recipes') }}</RouterLink>
      <RouterLink to="/favorites" class="topbar__link-with-badge">
        <span>{{ t('favorites') }}</span>
        <Badge v-if="recipes.favorites.length > 0" :value="recipes.favorites.length" severity="contrast" />
      </RouterLink>
      <RouterLink to="/meal-plan" class="topbar__link-with-badge">
        <span>{{ t('mealPlan') }}</span>
        <Badge v-if="mealPlan.meals.length > 0" :value="mealPlan.meals.length" severity="contrast" />
      </RouterLink>
      <RouterLink to="/account">{{ t('account') }}</RouterLink>
    </nav>

    <div class="topbar__actions">
      <Button
        type="button"
        severity="secondary"
        outlined
        rounded
        size="small"
        :label="preferences.language === 'en' ? 'UK' : 'EN'"
        :aria-label="t('switchLanguageAria')"
        @click="preferences.toggleLanguage()"
      />
      <Button
        type="button"
        severity="secondary"
        outlined
        rounded
        size="small"
        :icon="preferences.theme === 'light' ? 'pi pi-moon' : 'pi pi-sun'"
        :label="preferences.theme === 'light' ? t('dark') : t('light')"
        :aria-label="preferences.theme === 'light' ? t('enableDarkThemeAria') : t('enableLightThemeAria')"
        @click="preferences.toggleTheme()"
      />
    </div>
  </header>
</template>
