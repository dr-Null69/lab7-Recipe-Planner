import { onBeforeUnmount, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { recipeRepository } from '../api/recipe.repository'
import type { Recipe } from './types'

export function useFavoriteRecipes(favoriteIds: MaybeRefOrGetter<number[]>) {
  const recipes = ref<Recipe[]>([])
  const loading = ref(false)
  const error = ref('')
  let controller: AbortController | undefined
  let requestId = 0

  async function load() {
    const ids = [...new Set(toValue(favoriteIds))]
    controller?.abort()
    const currentRequestId = ++requestId

    if (ids.length === 0) {
      recipes.value = []
      loading.value = false
      error.value = ''
      return
    }

    const existingMap = new Map(recipes.value.map((item) => [item.id, item]))
    const missing = ids.filter((id) => !existingMap.has(id))

    if (missing.length === 0) {
      recipes.value = ids.map((id) => existingMap.get(id)!).filter(Boolean)
      loading.value = false
      error.value = ''
      return
    }

    controller = new AbortController()
    loading.value = true
    error.value = ''

    try {
      const loaded = await Promise.all(
        ids.map((id) => recipeRepository.getById(id, controller!.signal)),
      )
      if (currentRequestId !== requestId) return
      recipes.value = loaded
    } catch (reason) {
      if (currentRequestId !== requestId) return
      if (reason instanceof DOMException && reason.name === 'AbortError') return
      error.value = reason instanceof Error ? reason.message : 'Unable to load favorites.'
    } finally {
      if (currentRequestId === requestId) {
        loading.value = false
      }
    }
  }

  watch(
    () => [...toValue(favoriteIds)],
    () => void load(),
    { immediate: true },
  )

  onBeforeUnmount(() => controller?.abort())

  return { recipes, loading, error, load }
}
