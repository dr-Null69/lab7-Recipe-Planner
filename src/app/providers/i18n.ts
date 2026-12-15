import type { ComputedRef } from 'vue'
import type { AppLanguage } from '@/shared/config'
import type { I18nService } from '@/shared/lib'

const en = {
  // Navigation & shell
  mainNavAria: 'Main navigation',
  recipes: 'Recipes',
  favorites: 'Favorites',
  mealPlan: 'Meal plan',
  account: 'Account',
  dark: 'Dark',
  light: 'Light',
  switchLanguageAria: 'Switch language to Ukrainian',
  enableDarkThemeAria: 'Switch to dark theme',
  enableLightThemeAria: 'Switch to light theme',

  // Route titles
  routeHome: 'Home',
  routeRecipes: 'Recipes',
  routeRecipeDetails: 'Recipe details',
  routeFavorites: 'Favorites',
  routeMealPlan: 'Meal plan',
  routeAccount: 'Account',
  routeNotFound: 'Page not found',

  // Home
  planWithFlavor: 'Plan with flavor',
  makeEveryMeal: 'Make every meal matter.',
  homeDescription: 'Discover recipes, filter by tags or meal types, save favorites, and plan your week in minutes.',
  exploreRecipes: 'Explore recipes',
  quickMealTypes: 'Browse by meal type',
  recipeSummaryAria: 'Recipe summary',
  savedRecipes: 'Saved recipes',
  mealsPlanned: 'Meals planned',

  // Recipes & filters
  recipeLibrary: 'Recipe library',
  findFavorite: 'Find your next favorite.',
  recipesCount: 'recipes',
  mealsPlannedShort: 'meals',
  recipeFiltersAria: 'Recipe filters',
  search: 'Search',
  recipeName: 'Recipe name',
  tag: 'Tag',
  allTags: 'All tags',
  mealType: 'Meal type',
  allMealTypes: 'All meal types',
  sort: 'Sort',
  nameAZ: 'Name A-Z',
  highestRating: 'Highest rating',
  shortestTime: 'Shortest time',
  resetFilters: 'Reset',
  tagsLoadError: 'Could not load recipe tags from the server.',
  noFilters: 'No recipes match these filters.',
  viewRecipe: 'View recipe',
  minutesShort: 'min',
  addFavoriteAria: 'Add to favorites',
  removeFavoriteAria: 'Remove from favorites',

  // Favorites
  savedCollection: 'Saved collection',
  favoriteRecipes: 'Your favorite recipes.',
  noFavorites: 'Save a recipe to build your collection.',

  // Status & pagination
  loading: 'Loading...',
  empty: 'Nothing found.',
  retry: 'Try again',
  previous: 'Previous',
  next: 'Next',
  page: 'Page',
  of: 'of',
  paginationAria: 'Recipe pages',

  // Recipe details
  backRecipes: 'Back to recipes',
  minutes: 'minutes',
  servings: 'servings',
  rating: 'rating',
  calories: 'kcal',
  saveRecipe: 'Save recipe',
  savedRecipe: 'Saved',
  ingredients: 'Ingredients',
  instructions: 'Instructions',

  // Meal plan
  addMealPlan: 'Add to meal plan',
  dayLabel: 'Day',
  mealLabel: 'Meal',
  adding: 'Adding...',
  addToPlan: 'Add to plan',
  saving: 'Saving...',
  updateMeal: 'Save changes',
  cancel: 'Cancel',
  recipeAdded: 'Recipe added to {day}.',
  weeklyMenu: 'Weekly menu',
  planDays: 'Plan delicious days.',
  createMealEntry: 'Create a meal entry',
  editMealEntry: 'Edit meal entry',
  mealName: 'Meal name',
  familyPasta: 'Family pasta night',
  scheduledMeals: 'Scheduled meals',
  emptyPlan: 'Your meal plan is empty.',
  mealCreated: 'Meal added to your weekly plan.',
  mealUpdated: 'Meal entry updated.',
  mealRemoved: 'Meal removed from your plan.',
  openRecipeAria: 'Open recipe details',
  editMealAria: 'Edit meal entry',
  removeMealAria: 'Remove meal entry',

  // Account
  personalProfile: 'Personal profile',
  member: 'NOURISH member',
  accountTitle: 'Your kitchen, all together.',
  editProfile: 'Edit profile',
  name: 'Name',
  goal: 'Cooking goal',
  save: 'Save profile',
  profileSaved: 'Profile updated.',
  cookingGoal: 'Cooking goal',
  savedFavorites: 'Saved favorites',
  plannedMeals: 'Planned meals',
  weeklyPlan: 'Weekly meal plan',
  viewPlan: 'Open meal plan',

  // Not found
  notFoundTitle: 'This recipe is off the menu.',
  returnHome: 'Return home',

  // Validation & confirmations
  nameValidation: 'Meal name must contain at least 3 characters.',
  profileNameValidation: 'Name must contain at least 2 characters.',
  nameMaxValidation: 'Must not exceed 60 characters.',
  goalValidation: 'Goal must contain at least 5 characters.',
  goalMaxValidation: 'Goal must not exceed 180 characters.',
  dayValidation: 'Please select a valid day of the week.',
  mealSlotValidation: 'Please select a valid meal slot.',
  unsavedChangesConfirm: 'You have unsaved changes. Leave this page anyway?',

  // Toasts
  toastSavedTitle: 'Meal plan',
  toastPlanTitle: 'Meal plan',
  toastFavoritesTitle: 'Favorites',
  toastProfileTitle: 'Profile',
  addedToFavorites: 'Recipe added to favorites.',
  removedFromFavorites: 'Recipe removed from favorites.',

  // Days of week
  'day.Monday': 'Monday',
  'day.Tuesday': 'Tuesday',
  'day.Wednesday': 'Wednesday',
  'day.Thursday': 'Thursday',
  'day.Friday': 'Friday',
  'day.Saturday': 'Saturday',
  'day.Sunday': 'Sunday',

  // Meal slots
  'mealSlot.Breakfast': 'Breakfast',
  'mealSlot.Lunch': 'Lunch',
  'mealSlot.Dinner': 'Dinner',

  // Server meal types
  'mealType.Breakfast': 'Breakfast',
  'mealType.Lunch': 'Lunch',
  'mealType.Dinner': 'Dinner',
  'mealType.Snack': 'Snack',
  'mealType.Dessert': 'Dessert',
  'mealType.Appetizer': 'Appetizer',
  'mealType.Side Dish': 'Side Dish',
  'mealType.Beverage': 'Beverage',
} as const

export type TranslationKey = keyof typeof en

const uk: Record<TranslationKey, string> = {
  // Navigation & shell
  mainNavAria: 'Головна навігація',
  recipes: 'Рецепти',
  favorites: 'Улюблені',
  mealPlan: 'План харчування',
  account: 'Акаунт',
  dark: 'Темна',
  light: 'Світла',
  switchLanguageAria: 'Перемкнути мову на англійську',
  enableDarkThemeAria: 'Увімкнути темну тему',
  enableLightThemeAria: 'Увімкнути світлу тему',

  // Route titles
  routeHome: 'Головна',
  routeRecipes: 'Рецепти',
  routeRecipeDetails: 'Деталі рецепта',
  routeFavorites: 'Улюблені',
  routeMealPlan: 'План харчування',
  routeAccount: 'Акаунт',
  routeNotFound: 'Сторінку не знайдено',

  // Home
  planWithFlavor: 'Плануй із смаком',
  makeEveryMeal: 'Зроби кожну страву особливою.',
  homeDescription: 'Знаходь рецепти, фільтруй за тегами та типом страви, зберігай улюблені й плануй тиждень за хвилини.',
  exploreRecipes: 'Знайти рецепти',
  quickMealTypes: 'Швидкий вибір за типом страви',
  recipeSummaryAria: 'Зведення рецептів',
  savedRecipes: 'Збережені рецепти',
  mealsPlanned: 'Заплановані страви',

  // Recipes & filters
  recipeLibrary: 'Бібліотека рецептів',
  findFavorite: 'Знайди свій наступний улюблений рецепт.',
  recipesCount: 'рецептів',
  mealsPlannedShort: 'страв',
  recipeFiltersAria: 'Фільтри рецептів',
  search: 'Пошук',
  recipeName: 'Назва рецепта',
  tag: 'Тег',
  allTags: 'Усі теги',
  mealType: 'Тип страви',
  allMealTypes: 'Усі типи страв',
  sort: 'Сортування',
  nameAZ: 'Назва А-Я',
  highestRating: 'Найвищий рейтинг',
  shortestTime: 'Найкоротший час',
  resetFilters: 'Скинути',
  tagsLoadError: 'Не вдалося завантажити теги рецептів із сервера.',
  noFilters: 'Рецепти за цими фільтрами не знайдено.',
  viewRecipe: 'Переглянути рецепт',
  minutesShort: 'хв',
  addFavoriteAria: 'Додати до улюблених',
  removeFavoriteAria: 'Видалити з улюблених',

  // Favorites
  savedCollection: 'Збережена колекція',
  favoriteRecipes: 'Твої улюблені рецепти.',
  noFavorites: 'Збережи рецепт, щоб створити свою колекцію.',

  // Status & pagination
  loading: 'Завантаження...',
  empty: 'Нічого не знайдено.',
  retry: 'Спробувати ще раз',
  previous: 'Назад',
  next: 'Далі',
  page: 'Сторінка',
  of: 'з',
  paginationAria: 'Сторінки рецептів',

  // Recipe details
  backRecipes: 'Назад до рецептів',
  minutes: 'хвилин',
  servings: 'порцій',
  rating: 'рейтинг',
  calories: 'ккал',
  saveRecipe: 'Зберегти рецепт',
  savedRecipe: 'Збережено',
  ingredients: 'Інгредієнти',
  instructions: 'Інструкції',

  // Meal plan
  addMealPlan: 'Додати до плану харчування',
  dayLabel: 'День',
  mealLabel: 'Прийом їжі',
  adding: 'Додавання...',
  addToPlan: 'Додати до плану',
  saving: 'Збереження...',
  updateMeal: 'Зберегти зміни',
  cancel: 'Скасувати',
  recipeAdded: 'Рецепт додано на {day}.',
  weeklyMenu: 'Меню на тиждень',
  planDays: 'Плануй смачні дні.',
  createMealEntry: 'Створити запис страви',
  editMealEntry: 'Редагувати страву',
  mealName: 'Назва страви',
  familyPasta: 'Сімейна паста',
  scheduledMeals: 'Заплановані страви',
  emptyPlan: 'Твій план харчування порожній.',
  mealCreated: 'Страву додано до плану на тиждень.',
  mealUpdated: 'Запис страви оновлено.',
  mealRemoved: 'Страву видалено з плану.',
  openRecipeAria: 'Відкрити деталі рецепта',
  editMealAria: 'Редагувати страву',
  removeMealAria: 'Видалити страву',

  // Account
  personalProfile: 'Особистий профіль',
  member: 'Учасниця NOURISH',
  accountTitle: 'Твоя кухня в одному місці.',
  editProfile: 'Редагувати профіль',
  name: 'Імʼя',
  goal: 'Кулінарна мета',
  save: 'Зберегти профіль',
  profileSaved: 'Профіль оновлено.',
  cookingGoal: 'Кулінарна мета',
  savedFavorites: 'Збережені рецепти',
  plannedMeals: 'Заплановані страви',
  weeklyPlan: 'План харчування на тиждень',
  viewPlan: 'Відкрити план',

  // Not found
  notFoundTitle: 'Цього рецепта немає в меню.',
  returnHome: 'На головну',

  // Validation & confirmations
  nameValidation: 'Назва страви має містити щонайменше 3 символи.',
  profileNameValidation: 'Імʼя має містити щонайменше 2 символи.',
  nameMaxValidation: 'Максимум 60 символів.',
  goalValidation: 'Мета має містити щонайменше 5 символів.',
  goalMaxValidation: 'Мета не повинна перевищувати 180 символів.',
  dayValidation: 'Оберіть коректний день тижня.',
  mealSlotValidation: 'Оберіть коректний прийом їжі.',
  unsavedChangesConfirm: 'Є незбережені зміни. Все одно покинути сторінку?',

  // Toasts
  toastSavedTitle: 'План харчування',
  toastPlanTitle: 'План харчування',
  toastFavoritesTitle: 'Улюблені',
  toastProfileTitle: 'Профіль',
  addedToFavorites: 'Рецепт додано до улюблених.',
  removedFromFavorites: 'Рецепт видалено з улюблених.',

  // Days of week
  'day.Monday': 'Понеділок',
  'day.Tuesday': 'Вівторок',
  'day.Wednesday': 'Середа',
  'day.Thursday': 'Четвер',
  'day.Friday': 'Пʼятниця',
  'day.Saturday': 'Субота',
  'day.Sunday': 'Неділя',

  // Meal slots
  'mealSlot.Breakfast': 'Сніданок',
  'mealSlot.Lunch': 'Обід',
  'mealSlot.Dinner': 'Вечеря',

  // Server meal types
  'mealType.Breakfast': 'Сніданок',
  'mealType.Lunch': 'Обід',
  'mealType.Dinner': 'Вечеря',
  'mealType.Snack': 'Перекус',
  'mealType.Dessert': 'Десерт',
  'mealType.Appetizer': 'Закуска',
  'mealType.Side Dish': 'Гарнір',
  'mealType.Beverage': 'Напій',
}

const messages: Record<AppLanguage, Record<TranslationKey, string>> = { en, uk }

function interpolate(template: string, params?: Record<string, string | number>): string {
  if (!params) return template
  return Object.entries(params).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  )
}

export function translateAppKey(
  language: AppLanguage,
  key: string,
  params?: Record<string, string | number>,
): string {
  const dictionary = messages[language] as Record<string, string>
  const template = dictionary[key] ?? (en as Record<string, string>)[key] ?? key
  return interpolate(template, params)
}

export function createAppI18n(language: ComputedRef<AppLanguage>): I18nService {
  return {
    language,
    t(key: string, params?: Record<string, string | number>): string {
      return translateAppKey(language.value, key, params)
    },
  }
}
