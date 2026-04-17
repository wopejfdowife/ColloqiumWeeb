<template>
  <div id="app">
    <header>
      <h1>🏋️ Фитнес-расписание</h1>
      <nav>
        <router-link to="/">Главная</router-link>
        <router-link to="/add">Добавить тренировку</router-link>
      </nav>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
// Никакой дополнительной логики
</script>

<style scoped>
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background-color: #f5f5f5;
  border-bottom: 1px solid #ddd;
}
nav a {
  margin-left: 1rem;
  text-decoration: none;
  color: #2c3e50;
}
nav a.router-link-active {
  font-weight: bold;
  color: #42b983;
}
main {
  padding: 1rem;
}
</style>