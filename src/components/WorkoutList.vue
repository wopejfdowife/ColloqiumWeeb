<template>
  <div class="workout-list">
    <h2>Мои тренировки</h2>
    <div v-if="store.workouts.length === 0" class="empty">
      Пока нет тренировок. Добавьте первую!
    </div>
    <table v-else>
      <thead>
        <tr>
          <th>Вид</th>
          <th>Дата</th>
          <th>Время</th>
          <th>Длительность (мин)</th>
          <th>Тренер</th>
          <th>Статус</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="workout in store.workouts" :key="workout.id">
          <td>{{ workout.type }}</td>
          <td>{{ workout.date }}</td>
          <td>{{ workout.time }}</td>
          <td>{{ workout.duration }}</td>
          <td>{{ workout.trainer }}</td>
          <td>
            <span 
              class="status" 
              :class="workout.status"
              @click="toggleStatus(workout.id)"
            >
              {{ workout.status }}
            </span>
          </td>
          <td>
            <button @click="$router.push(`/edit/${workout.id}`)">✏️ Редактировать</button>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="actions">
      <button @click="$router.push('/add')" class="add-btn">➕ Добавить тренировку</button>
    </div>
  </div>
</template>

<script setup>
import { store } from '../store/workouts.js'

function toggleStatus(id) {
  store.toggleStatus(id)
}
</script>

<style scoped>
.workout-list {
  max-width: 1200px;
  margin: 0 auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
}
th, td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}
th {
  background-color: #f2f2f2;
}
.status {
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 500;
  display: inline-block;
}
.status.запланирована {
  background-color: #ffeeba;
  color: #856404;
}
.status.выполнена {
  background-color: #d4edda;
  color: #155724;
}
.status.пропущена {
  background-color: #f8d7da;
  color: #721c24;
}
.actions {
  margin-top: 1rem;
}
.add-btn {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}
.add-btn:hover {
  background-color: #369f6e;
}
.empty {
  text-align: center;
  color: #666;
  margin: 2rem 0;
}
</style>