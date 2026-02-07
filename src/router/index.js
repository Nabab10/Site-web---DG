import { createRouter, createWebHistory } from 'vue-router'


import Home from '@/views/Home.vue'
import Apropos from '@/views/Apropos.vue'
import Services from '@/views/Services.vue'
import Contact from '@/views/Contact.vue'
import Formation from '@/views/Formation.vue'
import Reference from '@/views/Reference.vue'
import Ressource from '@/views/Ressource.vue'
import Blogs from '@/views/Blogs.vue'
import Certification from '@/views/Certification.vue'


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
    path: '/contact',
    name: 'Contact',
    component: Contact,
    meta: {
      title: 'Nous contacter - DELCOM Group',
      description: 'Contactez DELCOM Group pour vos besoins en réseaux informatiques, télécommunications et solutions IoT'
    }
  },
  // Redirections pour compatibilité avec les anciennes URLs
  {
    path: '/demander-devis',
    redirect: '/contact'
  },
  {
    path: '/devis',
    redirect: '/contact'
  },
  {
    path: '/formation',
    name: 'formation',
    component: Formation,
    meta: {
      title: 'Formations - DELCOM Group',
      description: 'Formations pratiques aux métiers du numérique'
    }
  },
  {
    path: '/certification',
    name: 'certification',
    component: Certification,
    meta: {
      title: 'Certification - DELCOM Group',
      description: 'Certification de Delcom Group'
    }
  },
  // Redirections pour Formation (après la route principale)
  {
    path: '/Formation',
    redirect: '/formation'
  },
  {
    path: '/Formations',
    redirect: '/formation'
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
    redirect: '/rni-cem',
    meta: {
      title: 'Expertises - DELCOM Group'
    }
  },
  // Redirections des anciennes URLs vers les nouvelles
  {
    path: '/Expertise-1',
    redirect: '/rni-cem'
  },
  {
    path: '/expertise-1',
    redirect: '/rni-cem'
  },
  {
    path: '/Expertise-2',
    redirect: '/qos-mobile'
  },
  {
    path: '/expertise-2',
    redirect: '/qos-mobile'
  },
  {
    path: '/Expertise-3',
    redirect: '/iot'
  },
  {
    path: '/expertise-3',
    redirect: '/iot'
  },

  {
    path: '/rni-cem',
    name: 'RNI-CEM',
    component: Expertise1,
    meta: {
      title: 'RNI & CEM / EMF & EM Compliance - DELCOM Group',
      description: 'Mesures et audits des rayonnements électromagnétiques (RNI/CEM) - Rayonnements Non Ionisants et Compatibilité Électromagnétique'
    }
  },
  {
    path: '/qos-mobile',
    name: 'QoS-Mobile',
    component: Expertise2,
    meta: {
      title: 'QoS mobile / Mobile QoS - DELCOM Group',
      description: 'Qualité de service des réseaux mobiles (2G/3G/4G/5G) - Drive tests, audits QoS/QoE et optimisation'
    }
  },
  {
    path: '/iot',
    name: 'IoT',
    component: Expertise3,
    meta: {
      title: 'IoT appliqué / Applied IoT - DELCOM Group',
      description: 'Solutions IoT appliquées - Conception, installation et maintenance de solutions IoT : capteurs, connectivité, plateforme'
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
