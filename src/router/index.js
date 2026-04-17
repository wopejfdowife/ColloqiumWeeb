import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddEditView from '../views/AddEditView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/add',
    name: 'add',
    component: AddEditView
  },
  {
    path: '/edit/:id',
    name: 'edit',
    component: AddEditView,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router