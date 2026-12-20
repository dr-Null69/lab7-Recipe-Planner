<script setup lang="ts">
import { computed, ref } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import { useToast } from 'primevue/usetoast'
import { useAccountStore } from '@/entities/account'
import { useMealPlanStore } from '@/entities/meal-plan'
import { useRecipeClientStore } from '@/entities/recipe'
import { useI18n } from '@/shared/lib'
import { PageHeader } from '@/shared/ui'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const account = useAccountStore()
const recipes = useRecipeClientStore()
const mealPlan = useMealPlanStore()
const { t } = useI18n()

const pending = ref(false)

const validationSchema = computed(() =>
  toTypedSchema(
    z.object({
      name: z.string().trim().min(2, t('profileNameValidation')).max(60, t('nameMaxValidation')),
      goal: z.string().trim().min(5, t('goalValidation')).max(180, t('goalMaxValidation')),
    }),
  ),
)

const { handleSubmit, defineField, errors, meta, resetForm } = useForm<{
  name: string
  goal: string
}>({
  validationSchema,
  initialValues: {
    name: account.name,
    goal: account.goal,
  },
})

const [name, nameAttrs] = defineField('name')
const [goal, goalAttrs] = defineField('goal')

const onSubmit = handleSubmit(async (values) => {
  pending.value = true
  try {
    await new Promise((resolve) => window.setTimeout(resolve, 250))
    account.updateProfile({
      name: values.name,
      goal: values.goal,
    })
    resetForm({
      values: {
        name: account.name,
        goal: account.goal,
      },
    })
    toast.add({
      severity: 'success',
      summary: t('toastProfileTitle'),
      detail: t('profileSaved'),
      life: 3000,
    })
  } finally {
    pending.value = false
  }
})

onBeforeRouteLeave(() => {
  if (route.meta.confirmUnsaved && meta.value.dirty) {
    return window.confirm(t('unsavedChangesConfirm'))
  }
  return true
})
</script>

<template>
  <section class="page account-page">
    <div class="account-heading">
      <div class="account-avatar" aria-hidden="true">{{ account.name.slice(0, 1).toUpperCase() }}</div>
      <div>
        <span class="eyebrow">{{ t('member') }}</span>
        <h1>{{ account.name }}</h1>
        <p>{{ account.email }}</p>
      </div>
    </div>

    <div class="account-layout">
      <form class="account-profile" novalidate @submit.prevent="onSubmit">
        <h2>{{ t('editProfile') }}</h2>

        <label class="form-field">
          <span>{{ t('name') }}</span>
          <InputText
            v-model="name"
            v-bind="nameAttrs"
            type="text"
            fluid
            :invalid="Boolean(errors.name)"
          />
          <small v-if="errors.name" class="form-error">{{ errors.name }}</small>
        </label>

        <label class="form-field">
          <span>{{ t('goal') }}</span>
          <InputText
            v-model="goal"
            v-bind="goalAttrs"
            type="text"
            fluid
            :invalid="Boolean(errors.goal)"
          />
          <small v-if="errors.goal" class="form-error">{{ errors.goal }}</small>
        </label>

        <Button
          type="submit"
          icon="pi pi-save"
          rounded
          :label="pending ? t('saving') : t('save')"
          :loading="pending"
          :disabled="pending || !meta.dirty"
        />
      </form>

      <div class="account-overview">
        <PageHeader :title="t('accountTitle')" />
        <div class="account-stats">
          <div>
            <strong>{{ recipes.favorites.length }}</strong>
            <span>{{ t('savedFavorites') }}</span>
          </div>
          <div>
            <strong>{{ mealPlan.meals.length }}</strong>
            <span>{{ t('plannedMeals') }}</span>
          </div>
        </div>

        <div class="account-goal">
          <strong>{{ t('cookingGoal') }}</strong>
          <p>{{ account.goal }}</p>
        </div>

        <section class="account-plan">
          <h2>{{ t('weeklyPlan') }}</h2>
          <p v-if="mealPlan.meals.length === 0" class="account-plan__empty">{{ t('emptyPlan') }}</p>
          <ul v-else>
            <li v-for="meal in mealPlan.meals" :key="meal.id">
              <span>{{ t(`day.${meal.day}`) }}</span>
              <div>
                <strong>{{ meal.recipeName }}</strong>
                <small>{{ t(`mealSlot.${meal.mealType}`) }}</small>
              </div>
            </li>
          </ul>
          <Button
            type="button"
            icon="pi pi-calendar"
            severity="secondary"
            outlined
            rounded
            :label="t('viewPlan')"
            @click="router.push('/meal-plan')"
          />
        </section>
      </div>
    </div>
  </section>
</template>
