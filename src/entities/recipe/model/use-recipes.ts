import { computed, nextTick, onActivated, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter, type LocationQuery } from 'vue-router'
import { recipeRepository } from '../api/recipe.repository'
import type { Recipe, RecipeSortOption } from './types'

const PAGE_SIZE = 9
const DEFAULT_SORT: RecipeSortOption = 'name-asc'
const VALID_SORTS = new Set<RecipeSortOption>(['name-asc', 'rating-desc', 'time-asc'])

function parseSort(raw: unknown): RecipeSortOption {
  const value = String(raw ?? '')
  return VALID_SORTS.has(value as RecipeSortOption) ? (value as RecipeSortOption) : DEFAULT_SORT
}

function parsePage(raw: unknown): number {
  const num = Number(raw ?? 1)
  return Number.isInteger(num) && num > 0 ? num : 1
}

function parseFilters(query: LocationQuery) {
  return {
    search: String(query.search ?? ''),
    tag: String(query.tag ?? 'all') || 'all',
    mealType: String(query.mealType ?? 'all') || 'all',
    sort: parseSort(query.sort),
    page: parsePage(query.page),
  }
}

function queriesEqual(a: Record<string, string>, b: LocationQuery): boolean {
  const bKeys = Object.keys(b)
  const aKeys = Object.keys(a)
  if (aKeys.length !== bKeys.length) return false
  return aKeys.every((key) => String(b[key] ?? '') === a[key])
}

export function useRecipes() {
  const route = useRoute()
  const router = useRouter()

  const items = ref<Recipe[]>([])
  const total = ref(0)
  const loading = ref(false)
  const error = ref('')

  const tags = ref<string[]>([])
  const tagsLoading = ref(false)
  const tagsError = ref('')

  const initial = parseFilters(route.query)
  const search = ref(initial.search)
  const tag = ref(initial.tag)
  const mealType = ref(initial.mealType)
  const sort = ref<RecipeSortOption>(initial.sort)
  const page = ref(initial.page)

  let controller: AbortController | undefined
  let tagsController: AbortController | undefined
  let debounceTimer: number | undefined
  let requestId = 0
  let isSyncingFromRoute = false

  const pageCount = computed(() => Math.max(1, Math.ceil(total.value / PAGE_SIZE)))
  const hasActiveFilters = computed(
    () =>
      Boolean(search.value.trim()) ||
      tag.value !== 'all' ||
      mealType.value !== 'all' ||
      sort.value !== DEFAULT_SORT,
  )

  function buildQuery(): Record<string, string> {
    const query: Record<string, string> = {}
    const trimmed = search.value.trim()
    if (trimmed) query.search = trimmed
    if (tag.value !== 'all') query.tag = tag.value
    if (mealType.value !== 'all') query.mealType = mealType.value
    if (sort.value !== DEFAULT_SORT) query.sort = sort.value
    if (page.value > 1) query.page = String(page.value)
    return query
  }

  function syncUrl() {
    if (route.path !== '/recipes') return
    const nextQuery = buildQuery()
    if (!queriesEqual(nextQuery, route.query)) {
      void router.push({ query: nextQuery })
    }
  }

  async function load() {
    controller?.abort()
    controller = new AbortController()
    const currentId = ++requestId
    loading.value = true
    error.value = ''

    try {
      const data = await recipeRepository.getPage(
        {
          limit: PAGE_SIZE,
          skip: (page.value - 1) * PAGE_SIZE,
          query: search.value,
          tag: tag.value,
          mealType: mealType.value,
          sort: sort.value,
        },
        controller.signal,
      )
      if (currentId !== requestId) return
      items.value = data.items
      total.value = data.total
    } catch (reason) {
      if (currentId !== requestId) return
      if (reason instanceof DOMException && reason.name === 'AbortError') return
      error.value = reason instanceof Error ? reason.message : 'Unable to load recipes.'
    } finally {
      if (currentId === requestId) {
        loading.value = false
      }
    }
  }

  async function loadTags() {
    tagsController?.abort()
    tagsController = new AbortController()
    tagsLoading.value = true
    tagsError.value = ''

    try {
      tags.value = await recipeRepository.getTags(tagsController.signal)
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === 'AbortError') return
      tagsError.value = reason instanceof Error ? reason.message : 'Unable to load tags.'
    } finally {
      tagsLoading.value = false
    }
  }

  async function applyQueryFromRoute() {
    if (route.path !== '/recipes') return
    const next = parseFilters(route.query)
    const unchanged =
      next.search === search.value &&
      next.tag === tag.value &&
      next.mealType === mealType.value &&
      next.sort === sort.value &&
      next.page === page.value

    if (unchanged) return

    window.clearTimeout(debounceTimer)
    isSyncingFromRoute = true
    search.value = next.search
    tag.value = next.tag
    mealType.value = next.mealType
    sort.value = next.sort
    page.value = next.page
    await nextTick()
    isSyncingFromRoute = false
    void load()
  }

  function resetFilters() {
    window.clearTimeout(debounceTimer)
    search.value = ''
    tag.value = 'all'
    mealType.value = 'all'
    sort.value = DEFAULT_SORT
    page.value = 1
  }

  function prefetchRecipe(id: number) {
    recipeRepository.prefetchById(id)
  }

  watch(search, () => {
    window.clearTimeout(debounceTimer)
    if (isSyncingFromRoute) return
    debounceTimer = window.setTimeout(() => {
      if (page.value !== 1) {
        page.value = 1
        return
      }
      syncUrl()
      void load()
    }, 350)
  })

  watch([tag, mealType, sort], () => {
    if (isSyncingFromRoute) return
    if (page.value !== 1) {
      page.value = 1
      return
    }
    syncUrl()
    void load()
  })

  watch(page, () => {
    if (isSyncingFromRoute) return
    syncUrl()
    void load()
  })

  watch(
    () => route.query,
    () => {
      void applyQueryFromRoute()
    },
  )

  onActivated(() => {
    void applyQueryFromRoute()
  })

  onBeforeUnmount(() => {
    controller?.abort()
    tagsController?.abort()
    window.clearTimeout(debounceTimer)
  })

  void load()
  void loadTags()

  return {
    items,
    total,
    loading,
    error,
    tags,
    tagsLoading,
    tagsError,
    search,
    tag,
    mealType,
    sort,
    page,
    pageCount,
    hasActiveFilters,
    load,
    loadTags,
    resetFilters,
    prefetchRecipe,
  }
}
