<template>
  <div
    ref="sectionRef"
    class="w-full min-h-screen flex flex-col gap-3 sm:gap-4 md:gap-5 lg:gap-[15px]
           pt-12 sm:pt-16 md:pt-20 lg:pt-[94px]
           px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[166px]"
  >
    <!-- BARRE DE RECHERCHE -->
    <div
      :class="[
        'flex flex-col sm:flex-row items-center gap-2 sm:gap-3',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      ]"
    >
      <div class="flex items-center bg-white/60 rounded-[10px] p-2 sm:p-[10px] w-full sm:w-auto">
        <div class="relative w-full">
          <span class="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z"/>
            </svg>
          </span>

          <input
            type="text"
            placeholder="Rechercher"
            class="w-full sm:w-[300px] md:w-[500px] lg:w-[984px] h-[40px] sm:h-[44px]
                   bg-transparent outline-none text-gray-700 text-[14px] sm:text-[16px]
                   py-2 sm:py-[10px] pl-9 sm:pl-[44px] pr-4 sm:pr-[20px]
                   rounded-[10px] border-[1.5px] border-[#6C6C6C7A]"
          />
        </div>
      </div>

      <button
        class="w-[70px] sm:w-[84px] h-[40px] sm:h-[44px] flex items-center justify-center gap-1 sm:gap-[5px]
               px-2 sm:px-[12px] py-1 sm:py-[6px] rounded-[6px] border-[1px]
               bg-gradient-to-r from-[#0C59C1] to-[#1C448A] text-[12px] sm:text-[14px] text-white"
      >
        Type
        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06 0L10 10.92l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.27a.75.75 0 010-1.06z" clip-rule="evenodd"/>
        </svg>
      </button>
    </div>

    <!-- CONTENU -->
    <div
      :class="[
        'w-full flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 lg:gap-[40px] mt-6 sm:mt-8 md:mt-10 lg:mt-[40px]',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      ]"
    >
      <!-- MENU -->
      <div
        class="w-full lg:w-[400px] h-auto lg:h-[272px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]
               rounded-l-[6px] shadow-[0px_0px_12px_0px_#00000040]
               p-4 sm:p-5 md:p-6 lg:p-[40px] flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-[30px]"
      >
        <button @click="activeTab = 'guides'" :class="menuClass('guides')">
          GUIDES <span>›</span>
        </button>

        <button @click="activeTab = 'documents'" :class="menuClass('documents')">
          DOCUMENTS UTILES <span>›</span>
        </button>

        <button @click="activeTab = 'articles'" :class="menuClass('articles')">
          ARTICLES <span>›</span>
        </button>
      </div>

      <!-- CONTENU DROIT -->
      <div class="flex-1">
        <!-- DOCUMENTS -->
        <div v-if="activeTab === 'documents'" class="space-y-4 sm:space-y-5 lg:space-y-[20px]">
          <div
            v-for="(doc, index) in documents"
            :key="index"
            :style="{ transitionDelay: `${index * 150}ms` }"
            :class="[
              'w-full lg:w-[680px] flex flex-col border-r-2 lg:border-r-[9px] border-[#0C59C1] hover:bg-[#FFF8E6] p-3 sm:p-4 lg:p-[20px]',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            ]"
          >
            <h2 class="text-[#0C59C1] font-bold text-[16px] sm:text-[18px] lg:text-[20px] mb-3 sm:mb-4">
              {{ doc.title }}
            </h2>

            <div class="flex justify-end gap-2 sm:gap-3 lg:gap-4 border-t pt-3 sm:pt-4">
              <button class="btn-download btn-blue">
                <img :src="iconBlue" class="w-3 sm:w-4 lg:w-5" /> Télécharger
              </button>
              <button class="btn-download btn-red">
                <img :src="iconRed" class="w-3 sm:w-4 lg:w-5" /> Télécharger
              </button>
            </div>
          </div>
        </div>

        <!-- ARTICLES -->
        <div v-if="activeTab === 'articles'" class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-[30px]">
          <div
            v-for="(article, index) in articles"
            :key="index"
            :style="{ transitionDelay: `${index * 150}ms` }"
            :class="[
              'bg-white rounded-[10px] overflow-hidden transition-all hover:shadow-lg w-full sm:w-[95%] md:w-[98%] lg:w-[340px] h-auto sm:h-[400px] md:h-[450px] lg:h-[474px]',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            ]"
          >
            <img
              :src="article.image"
              class="w-full h-[150px] sm:h-[180px] md:h-[200px] lg:h-[216px] object-cover transition-transform duration-300 hover:scale-105"
            />

            <div class="bg-white w-full p-4 sm:p-5 lg:p-[33px] shadow-[0_8px_8px_rgba(0,0,0,0.2)]">
              <span
                class="font-montserrat font-semibold text-[14px] sm:text-[15px] lg:text-[16px]
                       leading-[112%] tracking-[0%] bg-gradient-to-r from-[#F40522] to-[#B90423]
                       bg-clip-text text-transparent"
              >
                ARTICLES
              </span>
              <hr class="w-[90%] sm:w-[95%] lg:w-[274px] border border-[#041E42] opacity-10 rotate-0 mt-1 sm:mt-[4px]" />

              <h3
                class="font-montserrat font-bold text-[18px] sm:text-[20px] lg:text-[24px]
                       leading-[120%] tracking-[-0.02em] text-[#0C59C1] mt-1 sm:mt-2"
              >
                {{ article.title }}
              </h3>

              <p
                class="text-[14px] sm:text-[16px] lg:text-[20px] leading-[120%] tracking-[0]
                       text-justify mt-1 sm:mt-2"
              >
                {{ article.excerpt }}
              </p>

              <button
                class="mt-3 sm:mt-4 w-[120px] sm:w-[130px] lg:w-[140px] h-[30px] sm:h-[35px] px-3 sm:px-4
                       font-bold flex items-center justify-center gap-1 sm:gap-2
                       bg-gradient-to-r from-[#FFCC00] to-[#F7A500] text-[12px] sm:text-[14px]"
              >
                LIRE PLUS →
              </button>
            </div>
          </div>
        </div>

        <!-- GUIDES -->
        <div v-if="activeTab === 'guides'" class="space-y-4 sm:space-y-5 lg:space-y-[20px]">
          <div
            v-for="(guide, index) in guides"
            :key="index"
            :style="{ transitionDelay: `${index * 150}ms` }"
            :class="[
              'w-full lg:w-[680px] flex flex-col border-r-2 lg:border-r-[9px] border-[#0C59C1] hover:bg-[#FFF8E6] p-3 sm:p-4 lg:p-[20px]',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            ]"
          >
            <h2 class="text-[#0C59C1] font-bold text-[16px] sm:text-[18px] lg:text-[20px] mb-3 sm:mb-4">
              {{ guide.title }}
            </h2>

            <div class="flex justify-end gap-2 sm:gap-3 lg:gap-4 border-t pt-3 sm:pt-4">
              <button class="btn-download btn-blue">
                <img :src="iconBlue" class="w-3 sm:w-4 lg:w-5" /> Télécharger
              </button>
              <button class="btn-download btn-red">
                <img :src="iconRed" class="w-3 sm:w-4 lg:w-5" /> Télécharger
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- PAGINATION -->
    <div class="flex justify-center mt-6 sm:mt-8 md:mt-10">
      <div class="flex gap-2 sm:gap-3 md:gap-4 items-center">
        <button class="w-8 sm:w-9 md:w-10 h-8 sm:h-9 md:h-10 rounded-full bg-[#B7D4F9] disabled:opacity-40 text-[12px] sm:text-[14px]">
          ‹
        </button>
        <button class="w-6 sm:w-7 md:w-8 h-8 sm:h-9 md:h-10 rounded-[8px] bg-[#FFCE00] text-[12px] sm:text-[14px] font-semibold">
          1
        </button>
        <button class="w-6 sm:w-7 md:w-8 h-8 sm:h-9 md:h-10 rounded-[8px] bg-[#E7EEF8] text-[12px] sm:text-[14px]">
          2
        </button>
        <button class="w-6 sm:w-7 md:w-8 h-8 sm:h-9 md:h-10 rounded-[8px] bg-[#E7EEF8] text-[12px] sm:text-[14px]">
          3
        </button>
        <button class="w-8 sm:w-9 md:w-10 h-8 sm:h-9 md:h-10 rounded-full bg-[#B7D4F9] disabled:opacity-40 text-[12px] sm:text-[14px]">
          ›
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import iconBlue from '@/assets/Ressources/file-earmark-pdf.png'
import iconRed from '@/assets/Ressources/file-earmark-word.png'
import article1 from '@/assets/Ressources/e16f82ea8493fa3c0a59e68ac67a43cd229f90f6.jpg'
import article2 from '@/assets/Ressources/e16f82ea8493fa3c0a59e68ac67a43cd229f90f6.jpg'
import article3 from '@/assets/Ressources/e16f82ea8493fa3c0a59e68ac67a43cd229f90f6.jpg'

const activeTab = ref('guides')
const isVisible = ref(false)
const sectionRef = ref(null)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        observer.unobserve(sectionRef.value)
      }
    },
    { threshold: 0.25 }
  )
  observer.observe(sectionRef.value)
})

const documents = [
  { title: 'ENGAGEMENT DE RESPECT DES OBLIGATIONS INCOMBANT AU DÉLÉGUÉ À LA PROTECTION DES DONNÉES PERSONNELLES' },
  { title: 'PIÈCES À JOINDRE AU FORMULAIRE UNIQUE' },
  { title: 'FORMULAIRE UNIQUE' },
  { title: 'FORMULAIRE COMPLÉMENTAIRE : POUR LA MISE EN ŒUVRE DE TRAITEMENTS SUR SITE WEB' },
]

const guides = [...documents,
  { title: 'FORMULAIRE COMPLÉMENTAIRE : POUR LA MISE EN ŒUVRE DE TRAITEMENTS PAR CAPTEURS' },
]

const articles = [
  {
    title: 'Comprendre mes tra...',
    excerpt: 'La configuration technique de votre ordinateur n’a pas de secret ! Votre ordinateur est r…',
    image: article1,
  },
  {
    title: 'Comprendre mes tra...',
    excerpt: 'La configuration technique de votre ordinateur n’a pas de secret ! Votre ordinateur est r…',
    image: article2,
  },
  {
    title: 'Comprendre mes tra...',
    excerpt: 'La configuration technique de votre ordinateur n’a pas de secret ! Votre ordinateur est r…',
    image: article3,
  },
  {
    title: 'Comprendre mes tra...',
    excerpt: 'La configuration technique de votre ordinateur n’a pas de secret ! Votre ordinateur est r…',
    image: article1,
  },
]

const menuClass = (tab) =>
  `w-full sm:w-[250px] md:w-[270px] lg:w-[289px] h-[36px] sm:h-[40px] md:h-[44px] flex items-center justify-between px-3 sm:px-4
   text-[14px] sm:text-[16px] md:text-[20px] transition-colors duration-200 rounded
   ${
     activeTab.value === tab
       ? 'bg-white text-[#0C59C1]'
       : 'text-white border-b border-blue-400 hover:bg-[#E7EEF8]/20'
   }`
</script>

<style scoped>
.btn-download {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 10px;
  color: white;
  font-size: 12px;
}

.btn-blue {
  background: linear-gradient(90deg, #0c59c1, #1c448a);
}

.btn-red {
  background: linear-gradient(90deg, #f40522, #b90423);
}

@media (min-width: 640px) {
  .btn-download {
    padding: 10px 20px;
    font-size: 14px;
    gap: 8px;
  }
}

@media (min-width: 1024px) {
  .btn-download {
    padding: 12px 20px;
    font-size: 14px;
    gap: 8px;
  }
}
</style>
