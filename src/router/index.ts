import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    // Public site (navbar + footer)
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/public/HomeView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/campanhas',
      name: 'campaigns',
      component: () => import('@/views/public/CampaignsView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/campanhas/:slug',
      name: 'campaign-detail',
      component: () => import('@/views/public/CampaignDetailView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/doar',
      name: 'donate',
      component: () => import('@/views/public/DonateView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/transparencia',
      name: 'transparency',
      component: () => import('@/views/public/TransparencyView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('@/views/public/AboutView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/contato',
      name: 'contact',
      component: () => import('@/views/public/ContactView.vue'),
      meta: { layout: 'public' },
    },

    // Auth (blank layout)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/public/LoginView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/public/RegisterView.vue'),
      meta: { layout: 'blank' },
    },

    // App (guarded, sidebar layout)
    {
      path: '/app',
      name: 'dashboard',
      component: () => import('@/views/app/DashboardView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/campanhas',
      name: 'app-campaigns',
      component: () => import('@/views/app/CampaignsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/doacoes',
      name: 'app-donations',
      component: () => import('@/views/app/DonationsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/doadores',
      name: 'app-donors',
      component: () => import('@/views/app/DonorsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/projetos',
      name: 'app-projects',
      component: () => import('@/views/app/ProjectsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/configuracoes',
      name: 'app-settings',
      component: () => import('@/views/app/SettingsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/public/NotFoundView.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
