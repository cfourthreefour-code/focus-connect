import { createRouter, createWebHistory } from 'vue-router'

// import views
import DashboardView from '../views/DashboardView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
    meta: { title: 'Dashboard' }
  },
  {
    path: '/feedback',
    name: 'feedback',
    component: () => import('../views/FeedbackView.vue'),
    meta: { title: 'Frontline Voice' }
  },
  {
    path: '/knowledge',
    name: 'knowledge',
    component: () => import('../views/KnowledgeHubView.vue'),
    meta: { title: 'Knowledge Hub' }
  },
  {
    path: '/values',
    name: 'values',
    component: () => import('../views/ValuesView.vue'),
    meta: { title: 'Values in Action' }
  },
  {
    path: '/wellbeing',
    name: 'wellbeing',
    component: () => import('../views/WellbeingView.vue'),
    meta: { title: 'Wellbeing Centre' }
  },
  {
    path: '/org-map',
    name: 'orgmap',
    component: () => import('../views/OrgMapView.vue'),
    meta: { title: 'Organisation Map' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: 'Page Not Found' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

// update page title on navigation
router.beforeEach((to, from, next) => {
  const baseTitle = 'Focus Connect'
  document.title = to.meta.title ? `${to.meta.title} | ${baseTitle}` : baseTitle
  next()
})

export default router