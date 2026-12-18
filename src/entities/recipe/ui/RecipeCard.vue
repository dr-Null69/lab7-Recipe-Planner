<script setup lang="ts">
import Button from 'primevue/button'
import { AppTag } from '@/shared/ui'
import type { Recipe } from '../model/types'

const props = withDefaults(
  defineProps<{
    recipe: Recipe
    favorite: boolean
    viewLabel?: string
    minutesLabel?: string
    favoriteAriaLabel?: string
    unfavoriteAriaLabel?: string
  }>(),
  {
    viewLabel: 'View recipe',
    minutesLabel: 'min',
    favoriteAriaLabel: 'Add to favorites',
    unfavoriteAriaLabel: 'Remove from favorites',
  },
)

defineEmits<{
  open: [id: number]
  favorite: [id: number]
  prefetch: [id: number]
  selectTag: [tag: string]
  selectMealType: [mealType: string]
}>()
</script>

<template>
  <article
    class="recipe-card"
    @mouseenter="$emit('prefetch', props.recipe.id)"
    @focusin="$emit('prefetch', props.recipe.id)"
  >
    <button
      class="recipe-card__image"
      type="button"
      :aria-label="`${props.viewLabel}: ${props.recipe.name}`"
      @click="$emit('open', props.recipe.id)"
    >
      <img :src="props.recipe.image" :alt="props.recipe.name" loading="lazy" />
    </button>

    <div class="recipe-card__body">
      <div class="recipe-card__meta">
        <AppTag :label="props.recipe.cuisine" severity="success" />
        <Button
          type="button"
          :icon="props.favorite ? 'pi pi-heart-fill' : 'pi pi-heart'"
          :severity="props.favorite ? 'contrast' : 'secondary'"
          text
          rounded
          :aria-pressed="props.favorite"
          :aria-label="props.favorite ? props.unfavoriteAriaLabel : props.favoriteAriaLabel"
          @click="$emit('favorite', props.recipe.id)"
        />
      </div>

      <h2 class="recipe-card__title">{{ props.recipe.name }}</h2>

      <p class="recipe-card__info">
        <span class="recipe-card__rating">
          <i class="pi pi-star-fill" aria-hidden="true" />
          {{ props.recipe.rating }}
        </span>
        <span>·</span>
        <span>{{ props.recipe.difficulty }}</span>
        <span>·</span>
        <span>{{ props.recipe.totalTimeMinutes }} {{ props.minutesLabel }}</span>
      </p>

      <div class="recipe-card__chips">
        <AppTag
          v-for="meal in props.recipe.mealType.slice(0, 1)"
          :key="`meal-${meal}`"
          :label="meal"
          severity="info"
          clickable
          @select="$emit('selectMealType', $event)"
        />
        <AppTag
          v-for="tagItem in props.recipe.tags.slice(0, 2)"
          :key="`tag-${tagItem}`"
          :label="tagItem"
          severity="secondary"
          clickable
          @select="$emit('selectTag', $event)"
        />
      </div>

      <div class="recipe-card__footer">
        <slot name="actions">
          <Button
            type="button"
            :label="props.viewLabel"
            icon="pi pi-arrow-right"
            icon-pos="right"
            text
            size="small"
            @click="$emit('open', props.recipe.id)"
          />
        </slot>
      </div>
    </div>
  </article>
</template>
