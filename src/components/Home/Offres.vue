<template>
  <section class="py-8 lg:py-16 px-4 lg:px-8">
    <h1 
      data-aos="fade-up" 
      data-aos-delay="100"
      class="text-[32px] lg:text-[48px] font-be-vietnam font-bold text-[#030C5B] mb-8 lg:mb-12 text-start lg:text-left">
      Nos services
    </h1>
    
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
      
      <!-- OFFRE 01 -->
      <router-link 
        to="/rni-cem"
        data-aos="fade-up"
        data-aos-delay="200"
        class="group relative overflow-hidden  bg-white  transition-all duration-500 ease-out transform hover:-translate-y-2"
      >
        <!-- Image de fond avec effet zoom -->
        <div class="relative h-[280px] lg:h-[320px] overflow-hidden">
          <img 
            :src="offres1" 
            alt="RNI & CEM"
            class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <!-- Overlay gradient au hover -->
          <div class="absolute inset-0 bg-gradient-to-t from-[#030C5B]/90 via-[#030C5B]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <!-- Badge numéro -->
          <div class="absolute top-4 left-4 w-12 h-12 bg-[#F2DA46] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <span class="text-[#030C5B] font-bebas font-bold text-xl">01</span>
          </div>
        </div>

        <!-- Contenu de la carte -->
        <div class="p-6 lg:p-8">
          <!-- Badge catégorie -->
          <div class="mb-3">
            <span class="inline-block px-3 py-1 bg-[#F2DA46]/20 text-[#030C5B] text-xs font-semibold rounded-full">
              EXPERTISE
            </span>
          </div>

          <!-- Titre -->
          <h3 class="text-[24px] lg:text-[28px] font-be-vietnam font-bold text-[#030C5B] mb-4 leading-tight group-hover:text-[#0619C1] transition-colors duration-300">
            Conformité électromagnétique<br />
          </h3>

          <!-- Description -->
          <p class="text-gray-600 text-sm lg:text-base leading-relaxed mb-6 line-clamp-3">
            Mesures et audits des rayonnements électromagnétiques pour protéger les personnes et sécuriser vos installations.
          </p>

          <!-- Bouton avec flèche -->
          <div class="flex items-center text-[#030C5B] font-semibold group-hover:text-[#0619C1] transition-colors duration-300">
            <span class="text-sm lg:text-base">En savoir plus</span>
            <svg 
              class="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>

        <!-- Ligne décorative en bas -->
        <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F2DA46] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      </router-link>

      <!-- OFFRE 02 -->
      <router-link 
        to="/qos-mobile"
        data-aos="fade-up"
        data-aos-delay="300"
        class="group relative overflow-hidden  bg-white  transition-all duration-500 ease-out transform hover:-translate-y-2"
      >
        <!-- Image de fond avec effet zoom -->
        <div class="relative h-[280px] lg:h-[320px] overflow-hidden">
          <img 
            :src="offres2" 
            alt="QoS Mobile"
            class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <!-- Overlay gradient au hover -->
          <div class="absolute inset-0 bg-gradient-to-t from-[#030C5B]/90 via-[#030C5B]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <!-- Badge numéro -->
          <div class="absolute top-4 left-4 w-12 h-12 bg-[#F2DA46] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <span class="text-[#030C5B] font-bebas font-bold text-xl">02</span>
          </div>
        </div>

        <!-- Contenu de la carte -->
        <div class="p-6 lg:p-8">
          <!-- Badge catégorie -->
          <div class="mb-3">
            <span class="inline-block px-3 py-1 bg-[#F2DA46]/20 text-[#030C5B] text-xs font-semibold rounded-full">
              EXPERTISE
            </span>
          </div>

          <!-- Titre -->
          <h3 class="text-[24px] lg:text-[28px] font-be-vietnam font-bold text-[#030C5B] mb-4 leading-tight group-hover:text-[#0619C1] transition-colors duration-300">
            QoS / QoE & optimisation<br />réseau
          </h3>

          <!-- Description -->
          <p class="text-gray-600 text-sm lg:text-base leading-relaxed mb-6 line-clamp-3">
            Qualité de service des réseaux mobiles (2G/3G/4G/5G) avec drive tests, audits QoS/QoE et optimisation.
          </p>

          <!-- Bouton avec flèche -->
          <div class="flex items-center text-[#030C5B] font-semibold group-hover:text-[#0619C1] transition-colors duration-300">
            <span class="text-sm lg:text-base">En savoir plus</span>
            <svg 
              class="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>

        <!-- Ligne décorative en bas -->
        <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F2DA46] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      </router-link>

      <!-- OFFRE 03 -->
      <router-link 
        to="/iot"
        data-aos="fade-up"
        data-aos-delay="400"
        class="group relative overflow-hidden  bg-white  transition-all duration-500 ease-out transform hover:-translate-y-2"
      >
        <!-- Image de fond avec effet zoom -->
        <div class="relative h-[280px] lg:h-[320px] overflow-hidden">
          <img 
            :src="offres3" 
            alt="IoT Appliqué"
            class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <!-- Overlay gradient au hover -->
          <div class="absolute inset-0 bg-gradient-to-t from-[#030C5B]/90 via-[#030C5B]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <!-- Badge numéro -->
          <div class="absolute top-4 left-4 w-12 h-12 bg-[#F2DA46] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <span class="text-[#030C5B] font-bebas font-bold text-xl">03</span>
          </div>
        </div>

        <!-- Contenu de la carte -->
        <div class="p-6 lg:p-8">
          <!-- Badge catégorie -->
          <div class="mb-3">
            <span class="inline-block px-3 py-1 bg-[#F2DA46]/20 text-[#030C5B] text-xs font-semibold rounded-full">
              EXPERTISE
            </span>
          </div>

          <!-- Titre -->
          <h3 class="text-[24px] lg:text-[28px] font-be-vietnam font-bold text-[#030C5B] mb-4 leading-tight group-hover:text-[#0619C1] transition-colors duration-300">
            IoT et solutions de données
          </h3>

          <!-- Description -->
          <p class="text-gray-600 text-sm lg:text-base leading-relaxed mb-6 line-clamp-3">
            Solutions IoT appliquées : conception, installation et maintenance de solutions IoT avec capteurs, connectivité et plateforme.
          </p>

          <!-- Bouton avec flèche -->
          <div class="flex items-center text-[#030C5B] font-semibold group-hover:text-[#0619C1] transition-colors duration-300">
            <span class="text-sm lg:text-base">En savoir plus</span>
            <svg 
              class="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>

        <!-- Ligne décorative en bas -->
        <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F2DA46] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      </router-link>

    </div>

    <!-- NOUVEAUX SERVICES (ACTIVÉS) -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto mt-8 lg:mt-12">

  <!-- OFFRE 04 - Compatibilité électromagnétique -->
  <router-link
    to="/com-electro"
    data-aos="fade-up"
    data-aos-delay="500"
    class="group relative overflow-hidden bg-white transition-all duration-500 ease-out transform hover:-translate-y-2"
  >
    <!-- Image -->
    <div class="relative h-[280px] lg:h-[320px] overflow-hidden">
      <img
        :src="offres4"
        alt="Compatibilité électromagnétique"
        class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div class="absolute inset-0 bg-gradient-to-t from-[#030C5B]/90 via-[#030C5B]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div class="absolute top-4 left-4 w-12 h-12 bg-[#F2DA46] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
        <span class="text-[#030C5B] font-bebas font-bold text-xl">04</span>
      </div>
    </div>

    <!-- Contenu -->
    <div class="p-6 lg:p-8">
      <div class="mb-3">
        <span class="inline-block px-3 py-1 bg-[#F2DA46]/20 text-[#030C5B] text-xs font-semibold rounded-full">
          EXPERTISE
        </span>
      </div>

      <h3 class="text-[24px] lg:text-[28px] font-be-vietnam font-bold text-[#030C5B] mb-4 leading-tight group-hover:text-[#0619C1] transition-colors duration-300">
        Compatibilité<br />électromagnétique
      </h3>

      <p class="text-gray-600 text-sm lg:text-base leading-relaxed mb-6 line-clamp-3">
        Mesures et audits CEM pour garantir la conformité réglementaire et la fiabilité des équipements.
      </p>

      <div class="flex items-center text-[#030C5B] font-semibold group-hover:text-[#0619C1] transition-colors duration-300">
        <span class="text-sm lg:text-base">En savoir plus</span>
        <svg
          class="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>

    <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F2DA46] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
  </router-link>

  <!-- OFFRE 05 - Fibre optique -->
  <router-link
    to="/fibre-optique"
    data-aos="fade-up"
    data-aos-delay="600"
    class="group relative overflow-hidden bg-white transition-all duration-500 ease-out transform hover:-translate-y-2"
  >
    <div class="relative h-[280px] lg:h-[320px] overflow-hidden">
      <img
        :src="offres5"
        alt="Fibre optique"
        class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div class="absolute inset-0 bg-gradient-to-t from-[#030C5B]/90 via-[#030C5B]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div class="absolute top-4 left-4 w-12 h-12 bg-[#F2DA46] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
        <span class="text-[#030C5B] font-bebas font-bold text-xl">05</span>
      </div>
    </div>

    <div class="p-6 lg:p-8">
      <div class="mb-3">
        <span class="inline-block px-3 py-1 bg-[#F2DA46]/20 text-[#030C5B] text-xs font-semibold rounded-full">
          EXPERTISE
        </span>
      </div>

      <h3 class="text-[24px] lg:text-[28px] font-be-vietnam font-bold text-[#030C5B] mb-4 leading-tight group-hover:text-[#0619C1] transition-colors duration-300">
        Fibre optique
      </h3>

      <p class="text-gray-600 text-sm lg:text-base leading-relaxed mb-6 line-clamp-3">
        Études, déploiement, recette et maintenance des réseaux fibre optique.
      </p>

      <div class="flex items-center text-[#030C5B] font-semibold group-hover:text-[#0619C1] transition-colors duration-300">
        <span class="text-sm lg:text-base">En savoir plus</span>
        <svg class="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300"
          fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>

    <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F2DA46] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
  </router-link>

  <!-- OFFRE 06 - Audit & conseil -->
  <router-link
    to="/audit-conseil"
    data-aos="fade-up"
    data-aos-delay="700"
    class="group relative overflow-hidden bg-white transition-all duration-500 ease-out transform hover:-translate-y-2"
  >
    <div class="relative h-[280px] lg:h-[320px] overflow-hidden">
      <img
        :src="offres6"
        alt="Audit & conseil"
        class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div class="absolute inset-0 bg-gradient-to-t from-[#030C5B]/90 via-[#030C5B]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div class="absolute top-4 left-4 w-12 h-12 bg-[#F2DA46] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
        <span class="text-[#030C5B] font-bebas font-bold text-xl">06</span>
      </div>
    </div>

    <div class="p-6 lg:p-8">
      <div class="mb-3">
        <span class="inline-block px-3 py-1 bg-[#F2DA46]/20 text-[#030C5B] text-xs font-semibold rounded-full">
          EXPERTISE
        </span>
      </div>

      <h3 class="text-[24px] lg:text-[28px] font-be-vietnam font-bold text-[#030C5B] mb-4 leading-tight group-hover:text-[#0619C1] transition-colors duration-300">
        Audit & conseil
      </h3>

      <p class="text-gray-600 text-sm lg:text-base leading-relaxed mb-6 line-clamp-3">
        Audits techniques, accompagnement stratégique et optimisation des infrastructures télécoms.
      </p>

      <div class="flex items-center text-[#030C5B] font-semibold group-hover:text-[#0619C1] transition-colors duration-300">
        <span class="text-sm lg:text-base">En savoir plus</span>
        <svg class="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300"
          fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>

    <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F2DA46] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
  </router-link>

</div>

  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import AOS from 'aos'
import offres1 from '@/assets/images/offres/6afff83e16f39d963d87c2fadac318f9f4c079e2.webp'
import offres2 from '@/assets/images/services/qos.png'
import offres3 from '@/assets/images/services/iot.jpg'
import offres4 from '@/assets/images/offres/9f35e019cf4414586884de99e7caaec09fc172cc.webp'
import offres5 from '@/assets/images/services/fibre_optique.webp'
import offres6 from '@/assets/images/services/audit.jpg'

onMounted(() => {
  AOS.refresh()
})
</script>

<style scoped>
/* Animation pour line-clamp */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
