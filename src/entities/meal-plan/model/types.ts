export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const

export type DayOfWeek = (typeof DAYS_OF_WEEK)[number]

export const MEAL_SLOTS = ['Breakfast', 'Lunch', 'Dinner'] as const

export type MealSlot = (typeof MEAL_SLOTS)[number]

export type PlannedMeal = {
  id: string
  recipeId: number | null
  recipeName: string
  day: DayOfWeek
  mealType: MealSlot
}

export type PlannedMealInput = Omit<PlannedMeal, 'id'>
