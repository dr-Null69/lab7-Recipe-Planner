import { defineComponent, h } from 'vue'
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

const NotFoundPlaceholder = defineComponent({
  name: 'NotFoundPlaceholder',
  render: () => h('section', { class: 'page not-found' }, [h('span', '404'), h('h1', 'Not found')]),
})

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/app/layouts/AppLayout.vue'),
      children: [
        { path: '', redirect: '/recipes' },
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
          path: ':pathMatch(.*)*',
          name: 'not-found',
          component: NotFoundPlaceholder,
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
