export const MEAL_TYPES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snack',
  'Dessert',
  'Appetizer',
  'Side Dish',
  'Beverage',
] as const

export type RecipeMealType = (typeof MEAL_TYPES)[number]

export type RecipeSortOption = 'name-asc' | 'rating-desc' | 'time-asc'

export type Recipe = {
  id: number
  name: string
  description: string
  cuisine: string
  mealType: string[]
  tags: string[]
  difficulty: string
  prepTimeMinutes: number
  cookTimeMinutes: number
  totalTimeMinutes: number
  servings: number
  caloriesPerServing: number
  ingredients: string[]
  instructions: string[]
  image: string
  rating: number
  reviewCount: number
}

export type RecipePage = {
  items: Recipe[]
  total: number
  skip: number
  limit: number
}

export type RecipeQueryParams = {
  limit: number
  skip: number
  query?: string
  tag?: string
  mealType?: string
  sort?: RecipeSortOption
}
