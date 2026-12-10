import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/pages/About.vue'),
    },
    {
      path: '/guide',
      component: () => import('@/pages/guide/index.vue'),
      children: [
        { path: '', redirect: '/guide/BaseButton' },
        { path: 'BaseButton', component: () => import('@/pages/guide/BaseButton.vue') },
        { path: 'Form', component: () => import('@/pages/guide/Form.vue') },
      ],
    },
  ],
})

export default router
