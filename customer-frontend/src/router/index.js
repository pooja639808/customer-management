import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../pages/LoginPage.vue'
import CustomerList from '../pages/CustomerList.vue'
import CustomerForm from '../pages/CustomerForm.vue'
import CustomerView from '../pages/CustomerView.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginPage },
  { path: '/customers', component: CustomerList },
  { path: '/customers/add', component: CustomerForm },
  { path: '/customers/edit/:id', component: CustomerForm },
  { path: '/customers/view/:id', component: CustomerView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard to protect customer pages
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  if (!token && to.path !== '/login') next('/login');
  else next();
});

export default router
