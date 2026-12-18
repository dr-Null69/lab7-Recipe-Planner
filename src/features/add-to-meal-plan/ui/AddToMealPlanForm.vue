<script setup lang="ts">
import { computed, ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import Button from 'primevue/button'
import Select from 'primevue/select'
import { useToast } from 'primevue/usetoast'
import {
  DAYS_OF_WEEK,
  MEAL_SLOTS,
  useMealPlanStore,
  type DayOfWeek,
  type MealSlot,
} from '@/entities/meal-plan'
import { useI18n } from '@/shared/lib'

const props = defineProps<{
  recipeId: number
  recipeName: string
}>()

const emit = defineEmits<{
  added: []
}>()

const mealPlan = useMealPlanStore()
const toast = useToast()
const { t } = useI18n()
const pending = ref(false)

const validationSchema = computed(() =>
  toTypedSchema(
    z.object({
      day: z.enum(DAYS_OF_WEEK, { message: t('dayValidation') }),
      mealType: z.enum(MEAL_SLOTS, { message: t('mealSlotValidation') }),
    }),
  ),
)

const { handleSubmit, defineField, errors, meta } = useForm<{
  day: DayOfWeek
  mealType: MealSlot
}>({
  validationSchema,
  initialValues: {
    day: 'Monday',
    mealType: 'Dinner',
  },
})

const [day, dayAttrs] = defineField('day')
const [mealType, mealTypeAttrs] = defineField('mealType')

const dayOptions = computed(() =>
  DAYS_OF_WEEK.map((value) => ({ label: t(`day.${value}`), value })),
)

const mealSlotOptions = computed(() =>
  MEAL_SLOTS.map((value) => ({ label: t(`mealSlot.${value}`), value })),
)

const onSubmit = handleSubmit(async (values) => {
  pending.value = true
  try {
    await new Promise((resolve) => window.setTimeout(resolve, 300))
    mealPlan.addMeal({
      recipeId: props.recipeId,
      recipeName: props.recipeName,
      day: values.day,
      mealType: values.mealType,
    })
    toast.add({
      severity: 'success',
      summary: t('toastSavedTitle'),
      detail: t('recipeAdded', { day: t(`day.${values.day}`) }),
      life: 3000,
    })
    emit('added')
  } finally {
    pending.value = false
  }
})
</script>

<template>
  <form class="plan-form" novalidate @submit.prevent="onSubmit">
    <h2>{{ t('addMealPlan') }}</h2>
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

    <Button
      type="submit"
      icon="pi pi-calendar-plus"
      rounded
      :label="pending ? t('adding') : t('addToPlan')"
      :loading="pending"
      :disabled="pending || !meta.valid"
    />
  </form>
</template>
