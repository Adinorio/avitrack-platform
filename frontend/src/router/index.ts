import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../components/Layout/MainLayout.vue'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/app',
      component: MainLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('../views/DashboardView.vue'),
          meta: { title: 'Dashboard' },
        },
        {
          path: 'species',
          name: 'species',
          component: () => import('../views/SpeciesView.vue'),
          meta: { title: 'Species' },
        },
        {
          path: 'sites',
          name: 'sites',
          component: () => import('../views/SitesView.vue'),
          meta: { title: 'Sites' },
        },
        {
          path: 'census',
          name: 'census',
          component: () => import('../views/CensusView.vue'),
          meta: { title: 'Census' },
        },
        {
          path: 'images',
          name: 'images',
          component: () => import('../views/ImagesView.vue'),
          meta: { title: 'Image Processing' },
        },
        {
          path: 'analytics',
          name: 'analytics',
          component: () => import('../views/AnalyticsView.vue'),
          meta: { title: 'Analytics' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/login',
    },
  ],
})

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('access_token')

  // If no token and trying to access protected route
  if (to.matched.some(record => record.meta.requiresAuth) && !token) {
    next('/login')
    return
  }

  // If has token and trying to access login page
  if (to.path === '/login' && token) {
    next('/app')
    return
  }

  // Default: allow navigation
  next()
})

export default router
