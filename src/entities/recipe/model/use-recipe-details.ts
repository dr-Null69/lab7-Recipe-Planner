import { onBeforeUnmount, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { recipeRepository } from '../api/recipe.repository'
import type { Recipe } from './types'

export function useRecipeDetails(id: MaybeRefOrGetter<number>) {
  const recipe = ref<Recipe | null>(null)
  const loading = ref(false)
  const error = ref('')
  let controller: AbortController | undefined
  let requestId = 0

  async function load() {
    const currentRecipeId = toValue(id)
    controller?.abort()
    const currentRequestId = ++requestId

    if (!Number.isInteger(currentRecipeId) || currentRecipeId <= 0) {
      recipe.value = null
      loading.value = false
      error.value = 'Invalid recipe identifier.'
      return
    }

    controller = new AbortController()
    loading.value = true
    error.value = ''

    try {
      const data = await recipeRepository.getById(currentRecipeId, controller.signal)
      if (currentRequestId !== requestId) return
      recipe.value = data
    } catch (reason) {
      if (currentRequestId !== requestId) return
      if (reason instanceof DOMException && reason.name === 'AbortError') return
      recipe.value = null
      error.value = reason instanceof Error ? reason.message : 'Unable to load recipe.'
    } finally {
      if (currentRequestId === requestId) {
        loading.value = false
      }
    }
  }

  watch(() => toValue(id), () => void load(), { immediate: true })
  onBeforeUnmount(() => controller?.abort())

  return { recipe, loading, error, load }
}
