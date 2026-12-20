<script setup lang="ts">
import { computed, ref } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import { useToast } from 'primevue/usetoast'
import {
  DAYS_OF_WEEK,
  MEAL_SLOTS,
  useMealPlanStore,
  type DayOfWeek,
  type MealSlot,
  type PlannedMeal,
} from '@/entities/meal-plan'
import { useI18n } from '@/shared/lib'
import { AppTag, PageHeader, StatusPanel } from '@/shared/ui'

const route = useRoute()
const router = useRouter()
const planStore = useMealPlanStore()
const toast = useToast()
const { t } = useI18n()

const pending = ref(false)
const editingId = ref<string | null>(null)

const validationSchema = computed(() =>
  toTypedSchema(
    z.object({
      recipeName: z
        .string()
        .trim()
        .min(3, t('nameValidation'))
        .max(60, t('nameMaxValidation')),
      day: z.enum(DAYS_OF_WEEK, { message: t('dayValidation') }),
      mealType: z.enum(MEAL_SLOTS, { message: t('mealSlotValidation') }),
    }),
  ),
)

const { handleSubmit, defineField, errors, meta, resetForm } = useForm<{
  recipeName: string
  day: DayOfWeek
  mealType: MealSlot
}>({
  validationSchema,
  initialValues: {
    recipeName: '',
    day: 'Monday',
    mealType: 'Dinner',
  },
})

const [recipeName, recipeNameAttrs] = defineField('recipeName')
const [day, dayAttrs] = defineField('day')
const [mealType, mealTypeAttrs] = defineField('mealType')

const dayOptions = computed(() =>
  DAYS_OF_WEEK.map((value) => ({ label: t(`day.${value}`), value })),
)

const mealSlotOptions = computed(() =>
  MEAL_SLOTS.map((value) => ({ label: t(`mealSlot.${value}`), value })),
)

const submitLabel = computed(() => {
  if (pending.value) return t('saving')
  return editingId.value ? t('updateMeal') : t('addToPlan')
})

const onSubmit = handleSubmit(async (values) => {
  pending.value = true
  try {
    await new Promise((resolve) => window.setTimeout(resolve, 250))

    if (editingId.value) {
      planStore.updateMeal(editingId.value, {
        recipeName: values.recipeName,
        day: values.day,
        mealType: values.mealType,
      })
      toast.add({
        severity: 'success',
        summary: t('toastPlanTitle'),
        detail: t('mealUpdated'),
        life: 3000,
      })
    } else {
      planStore.addMeal({
        recipeId: null,
        recipeName: values.recipeName,
        day: values.day,
        mealType: values.mealType,
      })
      toast.add({
        severity: 'success',
        summary: t('toastPlanTitle'),
        detail: t('mealCreated'),
        life: 3000,
      })
    }

    editingId.value = null
    resetForm({
      values: {
        recipeName: '',
        day: 'Monday',
        mealType: 'Dinner',
      },
    })
  } finally {
    pending.value = false
  }
})

function startEdit(meal: PlannedMeal) {
  editingId.value = meal.id
  resetForm({
    values: {
      recipeName: meal.recipeName,
      day: meal.day,
      mealType: meal.mealType,
    },
  })
}

function cancelEdit() {
  editingId.value = null
  resetForm({
    values: {
      recipeName: '',
      day: 'Monday',
      mealType: 'Dinner',
    },
  })
}

function removeMeal(meal: PlannedMeal) {
  planStore.removeMeal(meal.id)
  if (editingId.value === meal.id) {
    cancelEdit()
  }
  toast.add({
    severity: 'info',
    summary: t('toastPlanTitle'),
    detail: t('mealRemoved'),
    life: 2500,
  })
}

onBeforeRouteLeave(() => {
  if (route.meta.confirmUnsaved && meta.value.dirty) {
    return window.confirm(t('unsavedChangesConfirm'))
  }
  return true
})
</script>

<template>
  <section class="page">
    <PageHeader :eyebrow="t('weeklyMenu')" :title="t('planDays')">
      <span class="result-count">{{ planStore.meals.length }} {{ t('mealsPlannedShort') }}</span>
    </PageHeader>

    <div class="plan-layout">
      <form class="plan-form plan-form--card" novalidate @submit.prevent="onSubmit">
        <h2>{{ editingId ? t('editMealEntry') : t('createMealEntry') }}</h2>

        <label class="form-field">
          <span>{{ t('mealName') }}</span>
          <InputText
            v-model="recipeName"
            v-bind="recipeNameAttrs"
            type="text"
            :placeholder="t('familyPasta')"
            fluid
            :invalid="Boolean(errors.recipeName)"
          />
          <small v-if="errors.recipeName" class="form-error">{{ errors.recipeName }}</small>
        </label>

        <div class="form-row">
          <label class="form-field">
            <span>{{ t('dayLabel') }}</span>
            <Select
              v-model="day"
              v-bind="dayAttrs"
              :options="dayOptions"
              option-label="label"
              option-value="value"
              fluid
              :invalid="Boolean(errors.day)"
            />
            <small v-if="errors.day" class="form-error">{{ errors.day }}</small>
          </label>

          <label class="form-field">
            <span>{{ t('mealLabel') }}</span>
            <Select
              v-model="mealType"
              v-bind="mealTypeAttrs"
              :options="mealSlotOptions"
              option-label="label"
              option-value="value"
              fluid
              :invalid="Boolean(errors.mealType)"
            />
            <small v-if="errors.mealType" class="form-error">{{ errors.mealType }}</small>
          </label>
        </div>

        <div class="plan-form__actions">
          <Button
            type="submit"
            :icon="editingId ? 'pi pi-check' : 'pi pi-plus'"
            rounded
            :label="submitLabel"
            :loading="pending"
            :disabled="pending"
          />
          <Button
            v-if="editingId"
            type="button"
            severity="secondary"
            outlined
            rounded
            :label="t('cancel')"
            :disabled="pending"
            @click="cancelEdit"
          />
        </div>
      </form>

      <div class="plan-list">
        <h2>{{ t('scheduledMeals') }}</h2>
        <StatusPanel v-if="planStore.meals.length === 0" type="empty" :message="t('emptyPlan')" />

        <TransitionGroup v-else name="recipe" tag="div" class="plan-cards">
          <article
            v-for="meal in planStore.meals"
            :key="meal.id"
            class="plan-card"
            :class="{ 'plan-card--editing': editingId === meal.id }"
          >
            <div class="plan-card__content">
              <div class="plan-card__tags">
                <AppTag :label="t(`day.${meal.day}`)" severity="success" />
                <AppTag :label="t(`mealSlot.${meal.mealType}`)" severity="info" />
              </div>
              <h3>{{ meal.recipeName }}</h3>
            </div>

            <div class="plan-card__actions">
              <Button
                v-if="meal.recipeId !== null"
                type="button"
                icon="pi pi-external-link"
                severity="secondary"
                text
                rounded
                :aria-label="t('openRecipeAria')"
                @click="router.push(`/recipes/${meal.recipeId}`)"
              />
              <Button
                type="button"
                icon="pi pi-pencil"
                severity="secondary"
                text
                rounded
                :aria-label="t('editMealAria')"
                @click="startEdit(meal)"
              />
              <Button
                type="button"
                icon="pi pi-trash"
                severity="danger"
                text
                rounded
                :aria-label="t('removeMealAria')"
                @click="removeMeal(meal)"
              />
            </div>
          </article>
        </TransitionGroup>
      </div>
    </div>
  </section>
</template>
