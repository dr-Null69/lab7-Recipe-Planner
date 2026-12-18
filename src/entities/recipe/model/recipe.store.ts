import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useRecipeClientStore = defineStore(
  'recipe-client',
  () => {
    const favorites = ref<number[]>([1, 11, 20])

    function isFavorite(id: number): boolean {
      return favorites.value.includes(id)
    }

    function toggleFavorite(id: number): boolean {
      if (favorites.value.includes(id)) {
        favorites.value = favorites.value.filter((item) => item !== id)
        return false
      }
      favorites.value = [...favorites.value, id]
      return true
    }

    return { favorites, isFavorite, toggleFavorite }
  },
  {
    persist: true,
  },
)
