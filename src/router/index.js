import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Apropos from '@/views/Apropos.vue'
import Blogs from '@/views/Blogs.vue'
import Services from '@/views/Services.vue'
import Devis from '@/views/Devis.vue'
import Mention_Legale from '@/views/Mention_Legale.vue' 

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/a-propos', name: 'Apropos', component: Apropos },
  { path: '/blogs', name: 'Blogs', component: Blogs },
  { path: '/services', name: 'Services', component: Services },
  { path: '/demander-devis', name: 'Devis', component: Devis },
  { path: '/mention_legale', name: 'Mention_Legale', component: Mention_Legale },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
