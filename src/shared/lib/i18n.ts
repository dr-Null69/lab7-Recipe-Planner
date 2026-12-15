import { inject, provide, type ComputedRef, type InjectionKey } from 'vue'
import type { AppLanguage } from '@/shared/config'

export interface I18nService {
  language: ComputedRef<AppLanguage>
  t: (key: string, params?: Record<string, string | number>) => string
}

const I18N_KEY: InjectionKey<I18nService> = Symbol('app-i18n')

export function provideI18n(service: I18nService): void {
  provide(I18N_KEY, service)
}

export function useI18n(): I18nService {
  const service = inject(I18N_KEY)
  if (!service) {
    throw new Error('useI18n() must be called inside a component tree with provideI18n().')
  }
  return service
}
