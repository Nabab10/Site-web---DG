import { createRouter, createWebHistory } from 'vue-router'

/* Pages principales */
import Home from '@/views/Home.vue'
import Apropos from '@/views/Apropos.vue'
import Services from '@/views/Services.vue'
import Contact from '@/views/Contact.vue'
import Formation from '@/views/Formation.vue'
import Formation1 from '@/views/Formation1.vue'
import Formation2 from '@/views/Formation2.vue'
import Reference from '@/views/Reference.vue'
import Ressource from '@/views/Ressource.vue'
import Blogs from '@/views/Blogs.vue'
import Certification from '@/views/Certification.vue'

/* Expertises */
import Expertise1 from '@/views/Expertise1.vue' // RNI / CEM
import Expertise2 from '@/views/Expertise2.vue' // QoS Mobile
import Expertise3 from '@/views/Expertise3.vue' // IoT
import Expertise4 from '@/views/Expertise4.vue' // CEM
import Expertise5 from '@/views/Expertise5.vue' // Audit & Conseil
import Expertise6 from '@/views/Expertise6.vue' // Fibre optique

/* Légal */
import MentionLegale from '@/views/Mention_Legale.vue'
import Condition from '@/views/Condition.vue'
import Cookies from '@/views/Cookies.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: {
      title: 'Accueil - DELCOM Group',
      description: 'DELCOM Group - Services spécialisés en réseaux informatiques, télécommunications, fibre optique et formations'
    }
  },
  {
    path: '/a-propos',
    name: 'a-propos',
    component: Apropos,
    alias: ['/apropos'],
    meta: {
      title: 'À propos - DELCOM Group',
      description: 'Découvrez DELCOM Group, ses valeurs, sa vision et son organisation'
    }
  },
  {
    path: '/services',
    name: 'services',
    component: Services
  },
  {
    path: '/contact',
    name: 'contact',
    component: Contact
  },

  /* Redirections devis */
  { path: '/demander-devis', redirect: '/contact' },
  { path: '/devis', redirect: '/contact' },

  {
    path: '/formation',
    name: 'formation',
    component: Formation
  },
  {
    path: '/formation-reseaux-cybersecurite',
    name: 'formation-reseaux-cybersecurite',
    component: Formation1,
    meta: { title: 'Formation Réseaux & Cybersécurité - DELCOM Group' }
  },
  {
    path: '/formation-fibre-optique',
    name: 'formation-fibre-optique',
    component: Formation2,
    meta: { title: 'Formation Fibre optique - DELCOM Group' }
  },
  /* Redirections formations détaillées */
  { path: '/formation1', redirect: '/formation-reseaux-cybersecurite' },
  { path: '/formation2', redirect: '/formation-fibre-optique' },
  {
    path: '/certification',
    name: 'certification',
    component: Certification
  },

  /* Redirections Formation legacy */
  { path: '/Formation', redirect: '/formation' },
  { path: '/Formations', redirect: '/formation' },

  {
    path: '/reference',
    name: 'reference',
    component: Reference,
    alias: ['/references', '/References']
  },
  {
    path: '/ressource',
    name: 'ressource',
    component: Ressource,
    alias: ['/ressources', '/Ressources', '/Ressource']
  },
  {
    path: '/blogs',
    name: 'blogs',
    component: Blogs
  },

  /* Expertises */
  {
    path: '/rni-cem',
    name: 'rni-cem',
    component: Expertise1
  },
  {
    path: '/qos-mobile',
    name: 'qos-mobile',
    component: Expertise2
  },
  {
    path: '/iot',
    name: 'iot',
    component: Expertise3
  },
  {
    path: '/com-electro',
    name: 'com-electro',
    component: Expertise4
  },
  {
    path: '/audit-conseil',
    name: 'audit-conseil',
    component: Expertise6
  },
  {
    path: '/fibre-optique',
    name: 'fibre-optique',
    component: Expertise5
  },

  /* Redirections expertises legacy */
  { path: '/expertise', redirect: '/rni-cem' },
  { path: '/Expertise-1', redirect: '/rni-cem' },
  { path: '/expertise-1', redirect: '/rni-cem' },
  { path: '/Expertise-2', redirect: '/qos-mobile' },
  { path: '/expertise-2', redirect: '/qos-mobile' },
  { path: '/Expertise-3', redirect: '/iot' },
  { path: '/expertise-3', redirect: '/iot' },
  { path: '/expertise-4', redirect: '/com-electro' },
  { path: '/expertise-5', redirect: '/fibre-optique' },
  { path: '/expertise-6', redirect: '/audit-conseil' },

  /* Légal */
  {
    path: '/mention-legale',
    name: 'mention-legale',
    component: MentionLegale
  },
  {
    path: '/condition',
    name: 'condition',
    component: Condition
  },
  {
    path: '/cookies',
    name: 'cookies',
    component: Cookies
  },

  /* 404 */
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(_, __, savedPosition) {
    return savedPosition || { top: 0 }
  }
})

router.beforeEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
