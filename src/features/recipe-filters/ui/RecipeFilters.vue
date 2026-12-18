<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import type { RecipeSortOption } from '@/entities/recipe'
import { useI18n } from '@/shared/lib'

const props = withDefaults(
  defineProps<{
    search: string
    tag: string
    mealType: string
    sort: RecipeSortOption
    tags: string[]
    tagsLoading?: boolean
    mealTypes: readonly string[]
    hasActiveFilters?: boolean
  }>(),
  {
    tagsLoading: false,
    hasActiveFilters: false,
  },
)

const emit = defineEmits<{
  'update:search': [value: string]
  'update:tag': [value: string]
  'update:mealType': [value: string]
  'update:sort': [value: RecipeSortOption]
  reset: []
}>()

const { t } = useI18n()

const tagOptions = computed(() => [
  { label: t('allTags'), value: 'all' },
  ...props.tags.map((item) => ({ label: item, value: item })),
])

const mealTypeOptions = computed(() => [
  { label: t('allMealTypes'), value: 'all' },
  ...props.mealTypes.map((item) => ({
    label: t(`mealType.${item}`),
    value: item,
  })),
])

const sortOptions = computed<{ label: string; value: RecipeSortOption }[]>(() => [
  { label: t('nameAZ'), value: 'name-asc' },
  { label: t('highestRating'), value: 'rating-desc' },
  { label: t('shortestTime'), value: 'time-asc' },
])

function onSearchUpdate(value: string | undefined) {
  emit('update:search', value ?? '')
}
</script>

<template>
  <div class="filters" :aria-label="t('recipeFiltersAria')">
    <label class="filters__field filters__field--search">
      <span>{{ t('search') }}</span>
      <InputText
        type="search"
        :model-value="search"
        :placeholder="t('recipeName')"
        fluid
        @update:model-value="onSearchUpdate"
      />
    </label>

    <label class="filters__field">
      <span>{{ t('tag') }}</span>
      <Select
        :model-value="tag"
        :options="tagOptions"
        option-label="label"
        option-value="value"
        :loading="tagsLoading"
        filter
        fluid
        @update:model-value="$emit('update:tag', String($event ?? 'all'))"
      />
    </label>

    <label class="filters__field">
      <span>{{ t('mealType') }}</span>
      <Select
        :model-value="mealType"
        :options="mealTypeOptions"
        option-label="label"
        option-value="value"
        fluid
        @update:model-value="$emit('update:mealType', String($event ?? 'all'))"
      />
    </label>

    <label class="filters__field">
      <span>{{ t('sort') }}</span>
      <Select
        :model-value="sort"
        :options="sortOptions"
        option-label="label"
        option-value="value"
        fluid
        @update:model-value="$emit('update:sort', $event as RecipeSortOption)"
      />
    </label>

    <div v-if="hasActiveFilters" class="filters__reset">
      <Button
        type="button"
        icon="pi pi-filter-slash"
        severity="secondary"
        outlined
        rounded
        :label="t('resetFilters')"
        @click="$emit('reset')"
      />
    </div>
  </div>
</template>
