import { API_BASE_URL, httpGet } from '@/shared/api'
import type { Recipe, RecipePage, RecipeQueryParams, RecipeSortOption } from '../model/types'

type RecipeDto = Omit<Recipe, 'description' | 'totalTimeMinutes'>

type RecipesResponseDto = {
  recipes: RecipeDto[]
  total: number
  skip: number
  limit: number
}

const SORT_PARAMS: Record<RecipeSortOption, { sortBy: string; order: 'asc' | 'desc' }> = {
  'name-asc': { sortBy: 'name', order: 'asc' },
  'rating-desc': { sortBy: 'rating', order: 'desc' },
  'time-asc': { sortBy: 'cookTimeMinutes', order: 'asc' },
}

const detailCache = new Map<number, Recipe>()
const inFlightDetails = new Map<number, Promise<Recipe>>()
let tagsCache: string[] | null = null

function mapRecipeDtoToModel(dto: RecipeDto): Recipe {
  return {
    ...dto,
    description: dto.instructions.slice(0, 2).join(' '),
    totalTimeMinutes: dto.prepTimeMinutes + dto.cookTimeMinutes,
  }
}

function buildListUrl(
  params: {
    limit: number
    skip: number
    query: string
    tag: string
    mealType: string
    sort: RecipeSortOption
  },
  overrideLimit?: number,
): string {
  const { sortBy, order } = SORT_PARAMS[params.sort]
  const searchParams = new URLSearchParams({
    limit: String(overrideLimit ?? params.limit),
    skip: String(overrideLimit === 0 ? 0 : params.skip),
    sortBy,
    order,
  })

  if (params.query) {
    searchParams.set('q', params.query)
    return `${API_BASE_URL}/recipes/search?${searchParams.toString()}`
  }

  if (params.tag) {
    return `${API_BASE_URL}/recipes/tag/${encodeURIComponent(params.tag)}?${searchParams.toString()}`
  }

  if (params.mealType) {
    return `${API_BASE_URL}/recipes/meal-type/${encodeURIComponent(params.mealType)}?${searchParams.toString()}`
  }

  return `${API_BASE_URL}/recipes?${searchParams.toString()}`
}

export const recipeRepository = {
  async getTags(signal?: AbortSignal): Promise<string[]> {
    if (tagsCache) {
      return tagsCache
    }
    const data = await httpGet<string[]>(`${API_BASE_URL}/recipes/tags`, signal)
    const normalized = [...new Set(data.map((item) => item.trim()).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b),
    )
    tagsCache = normalized
    return normalized
  },

  async getPage(params: RecipeQueryParams, signal?: AbortSignal): Promise<RecipePage> {
    const query = params.query?.trim() ?? ''
    const tag = params.tag && params.tag !== 'all' ? params.tag.trim() : ''
    const mealType = params.mealType && params.mealType !== 'all' ? params.mealType.trim() : ''
    const sort: RecipeSortOption = params.sort ?? 'name-asc'

    const activeCount = Number(Boolean(query)) + Number(Boolean(tag)) + Number(Boolean(mealType))

    if (activeCount <= 1) {
      const url = buildListUrl({
        limit: params.limit,
        skip: params.skip,
        query,
        tag,
        mealType,
        sort,
      })
      const data = await httpGet<RecipesResponseDto>(url, signal)
      const items = data.recipes.map((dto) => {
        const model = mapRecipeDtoToModel(dto)
        detailCache.set(model.id, model)
        return model
      })
      return {
        items,
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      }
    }

    const url = buildListUrl(
      {
        limit: params.limit,
        skip: params.skip,
        query,
        tag: query ? '' : tag,
        mealType: query || tag ? '' : mealType,
        sort,
      },
      0,
    )
    const data = await httpGet<RecipesResponseDto>(url, signal)
    const mapped = data.recipes.map((dto) => {
      const model = mapRecipeDtoToModel(dto)
      detailCache.set(model.id, model)
      return model
    })

    const filtered = mapped.filter((recipe) => {
      const matchesTag =
        !tag || recipe.tags.some((item) => item.toLowerCase() === tag.toLowerCase())
      const matchesMealType =
        !mealType || recipe.mealType.some((item) => item.toLowerCase() === mealType.toLowerCase())
      return matchesTag && matchesMealType
    })

    return {
      items: filtered.slice(params.skip, params.skip + params.limit),
      total: filtered.length,
      skip: params.skip,
      limit: params.limit,
    }
  },

  async getById(id: number, signal?: AbortSignal): Promise<Recipe> {
    const cached = detailCache.get(id)
    if (cached) {
      return cached
    }

    const existing = inFlightDetails.get(id)
    if (existing) {
      return existing
    }

    const promise = httpGet<RecipeDto>(`${API_BASE_URL}/recipes/${id}`, signal)
      .then((dto) => {
        const model = mapRecipeDtoToModel(dto)
        detailCache.set(id, model)
        return model
      })
      .finally(() => {
        inFlightDetails.delete(id)
      })

    inFlightDetails.set(id, promise)
    return promise
  },

  prefetchById(id: number): void {
    if (!Number.isInteger(id) || id <= 0) return
    if (detailCache.has(id) || inFlightDetails.has(id)) return
    void this.getById(id).catch(() => undefined)
  },
}
