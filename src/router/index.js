import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Apropos from '@/views/Apropos.vue'
import Blogs from '@/views/Blogs.vue'
import Services from '@/views/Services.vue'
import Devis from '@/views/Devis.vue'
import Mention_Legale from '@/views/Mention_Legale.vue' 
import Expertise1 from '@/views/Expertise1.vue' 
import Expertise2 from '@/views/Expertise2.vue'
import Expertise3 from '@/views/Expertise3.vue'
import Formation from '@/views/Formation.vue'
import Reference from '@/views/Reference.vue'
import Ressource from '@/views/Ressource.vue'
import Condition from '@/views/Condition.vue'
import Cookies from '@/views/Cookies.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/a-propos', name: 'Apropos', component: Apropos },
  { path: '/blogs', name: 'Blogs', component: Blogs },
  { path: '/services', name: 'Services', component: Services },
  { path: '/demander-devis', name: 'Devis', component: Devis },
  { path: '/mention_legale', name: 'Mention_Legale', component: Mention_Legale },
  { path: '/Expertise-1', name: 'Expertise1', component: Expertise1 },
  { path: '/Expertise-2', name: 'Expertise2', component: Expertise2 },
  { path: '/Expertise-3', name: 'Expertise3', component: Expertise3 },
  { path: '/Formation', name: 'Formation', component: Formation },
  { path: '/References', name: 'Reference', component: Reference },
  { path: '/Ressources', name: 'Ressource', component: Ressource },
  { path: '/Condition', name: 'Condition', component: Condition },
  { path: '/Cookies', name: 'Cookies', component: Cookies },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
