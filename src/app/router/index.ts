import { createRouter, createWebHashHistory } from 'vue-router'
import { usePreferencesStore } from '@/shared/config'
import { translateAppKey } from '../providers/i18n'

declare module 'vue-router' {
  interface RouteMeta {
    titleKey: string
    validateNumericId?: boolean
    confirmUnsaved?: boolean
  }
}

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/app/layouts/AppLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/pages/home'),
          meta: { titleKey: 'routeHome' },
        },
        {
          path: 'recipes',
          name: 'recipes',
          component: () => import('@/pages/recipes'),
          meta: { titleKey: 'routeRecipes' },
        },
        {
          path: 'recipes/:id',
          name: 'recipe-detail',
          component: () => import('@/pages/recipe-detail'),
          props: true,
          meta: { titleKey: 'routeRecipeDetails', validateNumericId: true },
        },
        {
          path: 'favorites',
          name: 'favorites',
          component: () => import('@/pages/favorites'),
          meta: { titleKey: 'routeFavorites' },
        },
        {
          path: 'meal-plan',
          name: 'meal-plan',
          component: () => import('@/pages/meal-plan'),
          meta: { titleKey: 'routeMealPlan', confirmUnsaved: true },
        },
        {
          path: 'account',
          name: 'account',
          component: () => import('@/pages/account'),
          meta: { titleKey: 'routeAccount', confirmUnsaved: true },
        },
        {
          path: ':pathMatch(.*)*',
          name: 'not-found',
          component: () => import('@/pages/not-found'),
          meta: { titleKey: 'routeNotFound' },
        },
      ],
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  if (to.meta.validateNumericId) {
    const rawId = String(to.params.id ?? '')
    const isValid = /^\d+$/.test(rawId) && Number(rawId) > 0
    if (!isValid) {
      return {
        name: 'not-found',
        params: { pathMatch: to.path.split('/').slice(1) },
      }
    }
  }
  return true
})

router.afterEach((to) => {
  const preferences = usePreferencesStore()
  const title = translateAppKey(preferences.language, to.meta.titleKey)
  document.title = `${title} | NOURISH`
})

export default router
