// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ReportsView from '../views/ReportsView.vue'
import FindASpotView from '../views/FindASpotView.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/reports', name: 'Reports', component: ReportsView },
  { path: '/find-a-spot', name: 'FindASpot', component: FindASpotView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

