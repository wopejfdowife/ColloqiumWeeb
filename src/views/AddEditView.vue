<template>
  <div>
    <h2>{{ isEditMode ? 'Редактирование тренировки' : 'Новая тренировка' }}</h2>
    <WorkoutForm 
      :workoutData="workoutToEdit" 
      @save="handleSave" 
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import WorkoutForm from '../components/WorkoutForm.vue'
import { store } from '../store/workouts.js'

const route = useRoute()
const router = useRouter()

const isEditMode = computed(() => !!route.params.id)

const workoutToEdit = computed(() => {
  if (isEditMode.value) {
    const id = Number(route.params.id)
    return store.getWorkoutById(id) || {}
  }
  return {}
})

function handleSave(formData) {
  if (isEditMode.value) {
    const id = Number(route.params.id)
    store.updateWorkout(id, formData)
  } else {
    store.addWorkout(formData)
  }
  router.push('/')
}
</script>