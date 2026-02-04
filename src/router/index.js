import { createRouter, createWebHistory } from 'vue-router'


import Home from '@/views/Home.vue'
import Apropos from '@/views/Apropos.vue'
import Services from '@/views/Services.vue'
import Devis from '@/views/Devis.vue'
import Formation from '@/views/Formation.vue'
import Reference from '@/views/Reference.vue'
import Ressource from '@/views/Ressource.vue'
import Blogs from '@/views/Blogs.vue'


import Expertise1 from '@/views/Expertise1.vue'
import Expertise2 from '@/views/Expertise2.vue'
import Expertise3 from '@/views/Expertise3.vue'


import Mention_Legale from '@/views/Mention_Legale.vue'
import Condition from '@/views/Condition.vue'
import Cookies from '@/views/Cookies.vue'


const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Accueil - DELCOM Group',
      description: 'DELCOM Group - Services spécialisés en réseaux informatiques, télécommunications, fibre optique et formations'
    }
  },
  {
    path: '/a-propos',
    name: 'Apropos',
    component: Apropos,
    alias: ['/apropos'],
    meta: {
      title: 'À propos - DELCOM Group',
      description: 'Découvrez DELCOM Group, ses valeurs, sa vision et son organisation'
    }
  },
  {
    path: '/services',
    name: 'Services',
    component: Services,
    meta: {
      title: 'Nos Services - DELCOM Group',
      description: 'Découvrez nos services en réseaux informatiques, télécommunications et fibre optique'
    }
  },
  {
    path: '/demander-devis',
    name: 'Devis',
    component: Devis,
    alias: ['/devis'],
    meta: {
      title: 'Demander un devis - DELCOM Group',
      description: 'Demandez un devis personnalisé pour nos services'
    }
  },
  {
    path: '/formation',
    name: 'Formation',
    component: Formation,
    alias: ['/Formation', '/Formations'],
    meta: {
      title: 'Formations - DELCOM Group',
      description: 'Formations pratiques aux métiers du numérique'
    }
  },
  {
    path: '/reference',
    name: 'Reference',
    component: Reference,
    alias: ['/references', '/References'],
    meta: {
      title: 'Références - DELCOM Group',
      description: 'Découvrez nos réalisations et références'
    }
  },
  {
    path: '/ressource',
    name: 'Ressource',
    component: Ressource,
    alias: ['/ressources', '/Ressources', '/Ressource'],
    meta: {
      title: 'Ressources - DELCOM Group',
      description: 'Ressources et actualités DELCOM Group'
    }
  },
  {
    path: '/blogs',
    name: 'Blogs',
    component: Blogs,
    meta: {
      title: 'Blogs - DELCOM Group',
      description: 'Actualités et articles de blog DELCOM Group'
    }
  },

  {
    path: '/expertise',
    redirect: '/expertise-1',
    meta: {
      title: 'Expertises - DELCOM Group'
    }
  },
  {
    path: '/expertise-1',
    name: 'Expertise1',
    component: Expertise1,
    alias: ['/Expertise-1', '/rni-cem'],
    meta: {
      title: 'Expertise 1 - DELCOM Group',
      description: 'Notre première expertise'
    }
  },
  {
    path: '/expertise-2',
    name: 'Expertise2',
    component: Expertise2,
    alias: ['/Expertise-2', '/qos-mobile'],
    meta: {
      title: 'Expertise 2 - DELCOM Group',
      description: 'Notre deuxième expertise'
    }
  },
  {
    path: '/expertise-3',
    name: 'Expertise3',
    component: Expertise3,
    alias: ['/Expertise-3', '/iot'],
    meta: {
      title: 'Expertise 3 - DELCOM Group',
      description: 'Notre troisième expertise'
    }
  },

  {
    path: '/mention_legale',
    name: 'Mention_Legale',
    component: Mention_Legale,
    meta: {
      title: 'Mentions légales - DELCOM Group',
      description: 'Mentions légales et informations légales'
    }
  },
  {
    path: '/condition',
    name: 'Condition',
    component: Condition,
    meta: {
      title: 'Conditions d\'utilisation - DELCOM Group',
      description: 'Conditions d\'utilisation du site'
    }
  },
  {
    path: '/cookies',
    name: 'Cookies',
    component: Cookies,
    meta: {
      title: 'Politique des cookies - DELCOM Group',
      description: 'Politique de gestion des cookies'
    }
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/',
    meta: {
      title: 'Page non trouvée - DELCOM Group'
    }
  }
]
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})


router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})
export default router
