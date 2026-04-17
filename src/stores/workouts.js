import { reactive } from 'vue'

// Начальные тестовые данные (можно удалить или оставить для демонстрации)
const defaultWorkouts = [
  {
    id: 1,
    type: 'бег',
    date: '2026-04-18',
    time: '09:00',
    duration: 30,
    trainer: 'Иван Петров',
    status: 'запланирована'
  },
  {
    id: 2,
    type: 'йога',
    date: '2026-04-19',
    time: '18:30',
    duration: 60,
    trainer: 'Анна Смирнова',
    status: 'выполнена'
  }
]

export const store = reactive({
  workouts: [...defaultWorkouts],
  
  // Получить тренировку по id
  getWorkoutById(id) {
    return this.workouts.find(w => w.id === id)
  },
  
  // Добавить новую тренировку
  addWorkout(workout) {
    const newId = this.workouts.length > 0 
      ? Math.max(...this.workouts.map(w => w.id)) + 1 
      : 1
    this.workouts.push({ ...workout, id: newId })
  },
  
  // Обновить существующую тренировку
  updateWorkout(id, updatedData) {
    const index = this.workouts.findIndex(w => w.id === id)
    if (index !== -1) {
      this.workouts[index] = { ...this.workouts[index], ...updatedData }
    }
  },
  
  // Изменить статус (для переключения по клику)
  toggleStatus(id) {
    const workout = this.workouts.find(w => w.id === id)
    if (workout) {
      const statuses = ['запланирована', 'выполнена', 'пропущена']
      const currentIndex = statuses.indexOf(workout.status)
      const nextIndex = (currentIndex + 1) % statuses.length
      workout.status = statuses[nextIndex]
    }
  }
})