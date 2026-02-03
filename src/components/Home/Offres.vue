<template>
  <section class="">
    <h1 
      data-aos="fade-up" 
      data-aos-delay="100"
      class="text-[32px] lg:text-[48px] font-be-vietnam font-bold text-[#030C5B] mb-8 lg:mb-12 text-start lg:text-left px-4">
      Nos services
    </h1>
    <div class="w-full flex flex-col lg:flex-row border 0">

      <!-- OFFRE 01 -->
      
      <div
        data-aos="fade-up"
        data-aos-delay="200"
        class="relative group overflow-hidden border-b lg:border-r border-[#D6D9F0] w-full lg:w-[488px] h-auto lg:h-[656px] pt-[30px]">
        <router-link to="/Expertise-1">
        <!-- Image de fond -->
        <img :src="offres3" alt=""
          class="absolute inset-0 w-full h-full object-cover opacity-100 group-hover:opacity-0 transition-opacity duration-800 ease-in-out" />

        <!-- Overlay sombre par défaut -->
        <div class="absolute inset-0 bg-black/40 group-hover:opacity-0 transition-opacity duration-800 ease-in-out z-[1]">
        </div>

        <!-- Overlay de survol blanc -->
        <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-800 ease-in-out bg-white z-[2]">
        </div>

        <!-- Conteneur avec hover effect -->
        <div class="relative z-[3] w-[348px] h-[280px] group">
          <!-- Numéro décoratif -->
          <span
            class="absolute top-0 left-0 w-[348px] h-[208px] flex justify-center font-bebas font-normal text-[200px] leading-[100%] tracking-[0%] text-[#030C5B4A] opacity-60 pointer-events-none select-none bg-transparent group-hover:text-[#030C5B] group-hover:opacity-100 transition-all duration-500 ease-in-out">
            01
          </span>

          <!-- Texte secondaire -->
          <p
            class="absolute bottom-[110px] left-[70px] text-[24px] font-be-vietnam font-normal leading-[100%] tracking-[0%] opacity-100 text-white group-hover:text-[#030C5B] transition-colors duration-500 ease-in-out">
            OFFRE DELCOM GROUP
          </p>

          <!-- Titre principal -->
          <h3
            class="absolute bottom-[-80px] left-[70px] text-[40px] font-be-vietnam font-bold leading-[100%] tracking-[0%] opacity-100 text-white group-hover:text-[#030C5B] transition-colors duration-500 ease-in-out">
            RNI & CEM / EMF<br />& EM Compliance
          </h3>
        </div>
        </router-link>

      </div>
      




      <!-- OFFRE 02 -->

      <div
        data-aos="fade-up"
        data-aos-delay="300"
        class="relative group overflow-hidden border-b lg:border-r border-[#D6D9F0] w-full lg:w-[488px] h-auto lg:h-[656px] pt-[30px]">
        <router-link to="/Expertise-2">
        <!-- Image de fond -->
        <img :src="offres1" alt=""
          class="absolute inset-0 w-full h-full object-cover opacity-100 group-hover:opacity-0 transition-opacity duration-800 ease-in-out" />

        <!-- Overlay sombre par défaut -->
        <div class="absolute inset-0 bg-black/40 group-hover:opacity-0 transition-opacity duration-800 ease-in-out z-[1]">
        </div>

        <!-- Overlay de survol blanc -->
        <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-800 ease-in-out bg-white z-[2]">
        </div>

        <!-- Contenu -->
        <div class="relative z-[3] w-[348px] h-[280px]">
          <!-- Numéro décoratif -->
          <span
            class="absolute top-0 left-0 w-[348px] h-[208px] flex justify-center font-bebas font-normal text-[200px] leading-[100%] tracking-[0%] text-[#030C5B4A] opacity-60 pointer-events-none select-none bg-transparent group-hover:text-[#030C5B] group-hover:opacity-100 transition-all duration-500 ease-in-out">
            02
          </span>

          <!-- Texte secondaire -->
          <p
            class="absolute bottom-[110px] left-[70px] text-[24px] font-be-vietnam font-normal leading-[100%] tracking-[0%] opacity-100 text-white group-hover:text-[#030C5B] transition-colors duration-500 ease-in-out">
            OFFRE DELCOM GROUP
          </p>

          <!-- Titre principal -->
          <h3
            class="absolute bottom-[-0px] left-[70px] text-[40px] font-be-vietnam font-bold leading-[100%] tracking-[0%] opacity-100 text-white group-hover:text-[#030C5B] transition-colors duration-500 ease-in-out">
            QoS mobile /<br />Mobile QoS
          </h3>
        </div>
        </router-link>
      </div>

      <!-- OFFRE 03 -->
      <div
        data-aos="fade-up"
        data-aos-delay="400"
        class="relative group overflow-hidden border-b lg:border-r border-[#D6D9F0] w-full lg:w-[488px] h-auto lg:h-[656px] pt-[30px]">
        <router-link to="/Expertise-3">
        <!-- Image de fond -->
        <img :src="offres2" alt=""
          class="absolute inset-0 w-full h-full object-cover opacity-100 group-hover:opacity-0 transition-opacity duration-800 ease-in-out" />

        <!-- Overlay sombre par défaut -->
        <div class="absolute inset-0 bg-black/40 group-hover:opacity-0 transition-opacity duration-800 ease-in-out z-[1]">
        </div>

        <!-- Overlay de survol blanc -->
        <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-800 ease-in-out bg-white z-[2]">
        </div>

        <!-- Contenu -->
        <div class="relative z-[3] w-[348px] h-[280px]">
          <!-- Numéro décoratif -->
          <span
            class="absolute top-0 left-0 w-[348px] h-[208px] flex justify-center font-bebas font-normal text-[200px] leading-[100%] tracking-[0%] text-[#030C5B4A] opacity-60 pointer-events-none select-none bg-transparent group-hover:text-[#030C5B] group-hover:opacity-100 transition-all duration-500 ease-in-out">
            03
          </span>

          <!-- Texte secondaire -->
          <p
            class="absolute bottom-[110px] left-[70px] text-[24px] font-be-vietnam font-normal leading-[100%] tracking-[0%] opacity-100 text-white group-hover:text-[#030C5B] transition-colors duration-500 ease-in-out">
            OFFRE DELCOM GROUP
          </p>

          <!-- Titre principal -->
          <h3
            class="absolute bottom-[-0px] left-[70px] text-[40px] font-be-vietnam font-bold leading-[100%] tracking-[0%] opacity-100 text-white group-hover:text-[#030C5B] transition-colors duration-500 ease-in-out">
            IoT appliqué /<br />Applied IoT
          </h3>
        </div>
        </router-link>
      </div>


    </div>
  </section>
</template>


<script setup>
import { onMounted } from 'vue'
import AOS from 'aos'
import offres1 from '@/assets/images/offres/offres1.jpg'
import offres2 from '@/assets/images/offres/offres2.jpg'
import offres3 from '@/assets/images/offres/offres3.jpg'

onMounted(() => {
  AOS.refresh()
})
</script>

<style scoped>
/* Ajustements supplémentaires si nécessaire */
</style>
