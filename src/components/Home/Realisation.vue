<template>
  <section class="relative w-full py-[50px] lg:py-[80px] overflow-hidden">
    <!-- Titre de la section -->
    <div 
      data-aos="fade-up" 
      data-aos-delay="100"
      class="mb-8 lg:mb-12 px-4 lg:px-0"
    >
      <h2 class="text-[32px] lg:text-[48px] font-['Be_Vietnam_Pro'] font-bold text-[#030C5B] text-start lg:text-left mb-3">
        Nos réalisations
      </h2>
      <div class="w-[100px] lg:w-[150px] h-[4px] lg:h-[6px] bg-[#F2DA46] rounded-[12px] mb-4 lg:mb-6"></div>
      <p class="text-[16px] lg:text-[18px] font-['Be_Vietnam_Pro'] font-normal text-gray-700 leading-relaxed max-w-3xl">
        Nous mettons à disposition des solutions personnalisées, parfaitement adaptées aux infrastructures télécoms existantes et aux besoins d'intégration spécifiques de chaque client.
      </p>
    </div>

    <!-- Grille de réalisations -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4 lg:px-0">
      <!-- Carte de réalisation -->
      <div
        v-for="(realisation, index) in realisations"
        :key="index"
        data-aos="fade-up"
        :data-aos-delay="100 + (index * 100)"
        class="group relative overflow-hidden  hover:shadow-md transition-all duration-300 cursor-pointer"
      >
        <!-- Image -->
        <div class="relative h-[250px] lg:h-[280px] overflow-hidden">
          <img 
            :src="realisation.image" 
            :alt="realisation.title"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <!-- Overlay au survol -->
          <div class="absolute inset-0 bg-gradient-to-t from-[#030C5B]/90 via-[#030C5B]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <!-- Badge catégorie -->
          <div class="absolute top-4 left-4 z-10">
            <span class="px-3 py-1 bg-[#F2DA46] text-[#030C5B] text-xs font-bold rounded-full">
              {{ realisation.category }}
            </span>
          </div>
        </div>

        <!-- Contenu -->
        <div class="p-6">
          <h3 class="text-[20px] lg:text-[24px] font-['Be_Vietnam_Pro'] font-bold text-[#030C5B] mb-2 group-hover:text-[#0619C1] transition-colors duration-300">
            {{ realisation.title }}
          </h3>
          <p class="text-[14px] lg:text-[16px] font-['Be_Vietnam_Pro'] text-gray-600 leading-relaxed mb-4 line-clamp-3">
            {{ realisation.description }}
          </p>

          <!-- Statistiques -->
          <div class="flex items-center gap-4 pt-4 border-t border-gray-200">
            <div v-if="realisation.stats" class="flex items-center gap-2">
              <svg class="w-5 h-5 text-[#F2DA46]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm font-medium text-gray-700">{{ realisation.stats }}</span>
            </div>
            <div class="flex items-center gap-2 ml-auto">
              <span class="text-sm text-gray-500">{{ realisation.date }}</span>
            </div>
          </div>

          <!-- Lien voir plus -->
          <div class="mt-4 flex items-center gap-2 text-[#030C5B] group-hover:text-[#0619C1] transition-colors duration-300">
            <span class="text-sm font-medium">En savoir plus</span>
            <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Bouton voir toutes les réalisations -->
    <div 
      data-aos="fade-up" 
      data-aos-delay="400"
      class="flex justify-center mt-10 lg:mt-12 px-4 lg:px-0"
    >
      <router-link 
        to="/reference"
        class="px-8 py-3 bg-[#030C5B] hover:bg-[#0619C1] text-white font-['Be_Vietnam_Pro'] font-bold rounded-lg transition-all duration-300 flex items-center gap-2 group"
      >
        <span>Voir plus</span>
        <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import AOS from 'aos'

// Données des réalisations (à remplacer par vos vraies données)
const realisations = [
  {
    title: 'Audit RNI/CEM pour opérateur télécom',
    description: 'Mission complète de mesure et d\'audit des rayonnements électromagnétiques pour un opérateur majeur au Bénin.',
    category: 'RNI/CEM',
    image: '/src/assets/images/offres/offres1.jpg',
    stats: '36 missions',
    date: '2024'
  },
  {
    title: 'Déploiement réseau fibre optique',
    description: 'Conception et déploiement d\'un réseau de fibre optique pour une entreprise de télécommunications.',
    category: 'Réseaux',
    image: '/src/assets/images/offres/offres2.jpg',
    stats: '15 projets',
    date: '2024'
  },
  {
    title: 'Formation CCNA certifiée',
    description: 'Programme de formation pratique aux réseaux Cisco avec certification pour 50+ professionnels.',
    category: 'Formation',
    image: '/src/assets/images/offres/offres3.jpg',
    stats: '50+ certifiés',
    date: '2024'
  }
]

onMounted(() => {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true
  })
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

