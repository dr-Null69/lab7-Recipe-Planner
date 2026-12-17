import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  DAYS_OF_WEEK,
  MEAL_SLOTS,
  type DayOfWeek,
  type MealSlot,
  type PlannedMeal,
  type PlannedMealInput,
} from './types'

function createMealId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function normalizeMeals(raw: unknown): PlannedMeal[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
    .map((item, idx) => {
      const day = DAYS_OF_WEEK.includes(item.day as DayOfWeek) ? (item.day as DayOfWeek) : 'Monday'
      const mealType = MEAL_SLOTS.includes(item.mealType as MealSlot)
        ? (item.mealType as MealSlot)
        : 'Dinner'
      const recipeId = typeof item.recipeId === 'number' ? item.recipeId : null
      const recipeName = typeof item.recipeName === 'string' ? item.recipeName : 'Untitled meal'
      const id =
        typeof item.id === 'string' && item.id.trim().length > 0
          ? item.id
          : `legacy-${recipeId ?? 'custom'}-${day}-${mealType}-${idx}`
      return { id, recipeId, recipeName, day, mealType }
    })
}

export const useMealPlanStore = defineStore(
  'meal-plan',
  () => {
    const meals = ref<PlannedMeal[]>([
      {
        id: 'seed-1',
        recipeId: 1,
        recipeName: 'Classic Margherita Pizza',
        day: 'Monday',
        mealType: 'Dinner',
      },
      {
        id: 'seed-2',
        recipeId: 11,
        recipeName: 'Chicken Alfredo Pasta',
        day: 'Wednesday',
        mealType: 'Dinner',
      },
      {
        id: 'seed-3',
        recipeId: 20,
        recipeName: 'Caprese Salad',
        day: 'Saturday',
        mealType: 'Lunch',
      },
    ])

    const mealsByDay = computed<Record<DayOfWeek, PlannedMeal[]>>(() => {
      const grouped = Object.fromEntries(
        DAYS_OF_WEEK.map((day) => [day, [] as PlannedMeal[]]),
      ) as Record<DayOfWeek, PlannedMeal[]>

      for (const meal of meals.value) {
        grouped[meal.day].push(meal)
      }
      return grouped
    })

    function addMeal(input: PlannedMealInput): PlannedMeal {
      const created: PlannedMeal = {
        id: createMealId(),
        ...input,
      }
      meals.value = [...meals.value, created]
      return created
    }

    function updateMeal(id: string, patch: Partial<PlannedMealInput>): void {
      meals.value = meals.value.map((meal) => (meal.id === id ? { ...meal, ...patch } : meal))
    }

    function removeMeal(id: string): void {
      meals.value = meals.value.filter((meal) => meal.id !== id)
    }

    return { meals, mealsByDay, addMeal, updateMeal, removeMeal }
  },
  {
    persist: {
      afterHydrate: ({ store }) => {
        store.meals = normalizeMeals(store.meals)
      },
    },
  },
)
