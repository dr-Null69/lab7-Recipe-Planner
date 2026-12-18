import { defineStore } from 'pinia'
import { ref } from 'vue'

export type UserProfilePatch = {
  name: string
  goal: string
}

export const useAccountStore = defineStore(
  'account',
  () => {
    const name = ref('Artur Pohilenko')
    const email = ref('artur.p@example.com')
    const goal = ref('Cook balanced meals 5 days a week')

    function setName(value: string) {
      name.value = value
    }

    function setGoal(value: string) {
      goal.value = value
    }

    function updateProfile(patch: UserProfilePatch) {
      name.value = patch.name
      goal.value = patch.goal
    }

    return { name, email, goal, setName, setGoal, updateProfile }
  },
  { persist: true },
)
