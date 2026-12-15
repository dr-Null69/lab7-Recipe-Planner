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

const PlaceholderView = defineComponent({
  name: 'PlaceholderView',
  render: () => h('section', { class: 'page' }, [h('h1', 'NOURISH')]),
})

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/app/layouts/AppLayout.vue'),
      children: [
        {
          path: ':pathMatch(.*)*',
          name: 'placeholder',
          component: PlaceholderView,
          meta: { titleKey: 'routeHome' },
        },
      ],
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  const preferences = usePreferencesStore()
  const title = translateAppKey(preferences.language, to.meta.titleKey)
  document.title = `${title} | NOURISH`
})

export default router
