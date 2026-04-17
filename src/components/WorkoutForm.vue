<template>
  <form @submit.prevent="handleSubmit" class="workout-form">
    <div class="form-group">
      <label for="type">Тип тренировки *</label>
      <select id="type" v-model="form.type" required>
        <option value="">Выберите тип</option>
        <option value="бег">Бег</option>
        <option value="йога">Йога</option>
        <option value="зал">Зал</option>
        <option value="плавание">Плавание</option>
      </select>
      <span v-if="errors.type" class="error">{{ errors.type }}</span>
    </div>

    <div class="form-group">
      <label for="date">Дата тренировки *</label>
      <input 
        type="date" 
        id="date" 
        v-model="form.date" 
        :min="today" 
        required
      />
      <span v-if="errors.date" class="error">{{ errors.date }}</span>
    </div>

    <div class="form-group">
      <label for="time">Время начала *</label>
      <input 
        type="time" 
        id="time" 
        v-model="form.time" 
        required
      />
      <span v-if="errors.time" class="error">{{ errors.time }}</span>
    </div>

    <div class="form-group">
      <label for="duration">Длительность (мин) *</label>
      <input 
        type="number" 
        id="duration" 
        v-model.number="form.duration" 
        min="15" 
        max="180" 
        required
      />
      <span v-if="errors.duration" class="error">{{ errors.duration }}</span>
    </div>

    <div class="form-group">
      <label for="trainer">Тренер *</label>
      <input 
        type="text" 
        id="trainer" 
        v-model="form.trainer" 
        placeholder="Имя Фамилия" 
        required
      />
      <span v-if="errors.trainer" class="error">{{ errors.trainer }}</span>
    </div>

    <div class="form-actions">
      <button type="submit" class="save-btn">💾 Сохранить</button>
      <button type="button" @click="$router.back()" class="cancel-btn">❌ Отмена</button>
    </div>
  </form>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  workoutData: {
    type: Object,
    default: () => ({
      type: '',
      date: '',
      time: '',
      duration: 30,
      trainer: '',
      status: 'запланирована' // по умолчанию для новых записей
    })
  }
})

const emit = defineEmits(['save'])

// Сегодняшняя дата в формате YYYY-MM-DD для min атрибута
const today = new Date().toISOString().split('T')[0]

// Реактивная форма
const form = reactive({
  type: props.workoutData.type || '',
  date: props.workoutData.date || '',
  time: props.workoutData.time || '',
  duration: props.workoutData.duration || 30,
  trainer: props.workoutData.trainer || '',
  status: props.workoutData.status || 'запланирована'
})

// Объект для ошибок валидации
const errors = ref({
  type: '',
  date: '',
  time: '',
  duration: '',
  trainer: ''
})

// Валидация поля "Тренер": два слова с большой буквы
function validateTrainer(value) {
  if (!value) return 'Обязательное поле'
  const words = value.trim().split(/\s+/)
  if (words.length !== 2) return 'Введите ровно два слова'
  const nameRegex = /^[А-ЯA-Z][а-яa-z]*$/
  if (!nameRegex.test(words[0]) || !nameRegex.test(words[1])) {
    return 'Оба слова должны начинаться с заглавной буквы'
  }
  return ''
}

// Проверка всей формы
function validateForm() {
  let isValid = true
  
  errors.value.type = form.type ? '' : 'Выберите тип тренировки'
  if (errors.value.type) isValid = false
  
  if (!form.date) {
    errors.value.date = 'Выберите дату'
    isValid = false
  } else if (form.date < today) {
    errors.value.date = 'Дата не может быть раньше сегодняшнего дня'
    isValid = false
  } else {
    errors.value.date = ''
  }
  
  if (!form.time) {
    errors.value.time = 'Укажите время'
    isValid = false
  } else {
    errors.value.time = ''
  }
  
  if (!form.duration) {
    errors.value.duration = 'Укажите длительность'
    isValid = false
  } else if (form.duration < 15 || form.duration > 180) {
    errors.value.duration = 'Длительность должна быть от 15 до 180 минут'
    isValid = false
  } else {
    errors.value.duration = ''
  }
  
  errors.value.trainer = validateTrainer(form.trainer)
  if (errors.value.trainer) isValid = false
  
  return isValid
}

// Обработка отправки формы
function handleSubmit() {
  if (validateForm()) {
    emit('save', { ...form })
  }
}

// При изменении props обновляем форму (для режима редактирования)
watch(
  () => props.workoutData,
  (newVal) => {
    form.type = newVal.type || ''
    form.date = newVal.date || ''
    form.time = newVal.time || ''
    form.duration = newVal.duration || 30
    form.trainer = newVal.trainer || ''
    form.status = newVal.status || 'запланирована'
  },
  { immediate: true, deep: true }
)
</script>

<style scoped>
.workout-form {
  max-width: 500px;
  margin: 0 auto;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fafafa;
}
.form-group {
  margin-bottom: 1rem;
}
label {
  display: block;
  margin-bottom: 0.25rem;
  font-weight: 500;
}
input, select {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}
.error {
  color: #d32f2f;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
}
.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}
.save-btn {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  flex: 1;
}
.save-btn:hover {
  background-color: #369f6e;
}
.cancel-btn {
  background-color: #f0f0f0;
  border: 1px solid #ccc;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  flex: 1;
}
.cancel-btn:hover {
  background-color: #e0e0e0;
}
</style>