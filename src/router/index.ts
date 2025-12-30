import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../view/HomeView.vue";
const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/employees',
    component: () => import('../view/EmployeesView.vue')
  },
  {
    path: '/employees/:id',
    component: () => import('../view/EmployeeDetailView.vue')},
]
const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router