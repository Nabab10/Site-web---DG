<template>
  <div
    class="w-full min-h-[1449px] flex flex-col gap-[15px]
           pt-[94px] pr-[166px] pb-[94px] pl-[166px]"
  >
    <!-- BARRE DE RECHERCHE -->
    <div class="flex items-center gap-2">
      <div class="flex items-center bg-white/60 rounded-[10px] p-[10px]">
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z"/>
            </svg>
          </span>

          <input
            type="text"
            placeholder="Rechercher"
            class="w-[984px] h-[44px] bg-transparent outline-none text-gray-700
                   py-[10px] pl-[44px] pr-[20px]
                   rounded-[10px] border-[1.5px] border-[#6C6C6C7A]"
          />
        </div>
      </div>

      <button
        class="w-[84px] h-[44px] flex items-center justify-center gap-[5px]
               px-[12px] py-[6px] rounded-[6px] border-[1px]
               bg-gradient-to-r from-[#0C59C1] to-[#1C448A] text-white"
      >
        Type
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4"
             viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06 0L10 10.92l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.27a.75.75 0 010-1.06z"
                clip-rule="evenodd"/>
        </svg>
      </button>
    </div>

    <!-- CONTENU -->
    <div class="w-full flex gap-[40px] mt-[40px]">
      <!-- MENU -->
      <div
        class="h-[272px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]
               rounded-l-[6px] shadow-[0px_0px_12px_0px_#00000040]
               p-[40px] flex flex-col gap-[30px]"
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
        <div v-if="activeTab === 'documents'" class="space-y-[20px]">
          <div
            v-for="(doc, index) in documents"
            :key="index"
            class="w-[680px] flex flex-col
                   border-r-[9px] border-[#0C59C1]
                   hover:bg-[#FFF8E6] p-[20px]"
          >
            <h2 class="text-[#0C59C1] font-bold text-[20px] mb-4">
              {{ doc.title }}
            </h2>

            <div class="flex justify-end gap-4 border-t pt-4">
              <button class="btn-blue">
                <img :src="iconBlue" class="w-5" /> Télécharger
              </button>
              <button class="btn-red">
                <img :src="iconRed" class="w-5" /> Télécharger
              </button>
            </div>
          </div>
        </div>

        <!-- ARTICLES -->
        <div v-if="activeTab === 'articles'" class="grid grid-cols-2 gap-[30px]">
          <div
  v-for="(article, index) in articles"
  :key="index"
  class="article-card bg-white rounded overflow-hidden
         transition hover:shadow-lg w-[340px] h-[474px]"
>

            <img
              :src="article.image"
              class="w-full   object-cover transition-transform duration-300 hover:scale-105"
            />

            <div
  class="bg-white
         w-[340px] h-[245px]
         p-[33px]
         shadow-[0_8px_8px_rgba(0,0,0,0.2)]"
>
  <span
  class="font-['Montserrat']
         font-semibold
         text-[16px]
         leading-[112%]
         tracking-[0%]
         bg-gradient-to-r from-[#F40522] to-[#B90423]
         bg-clip-text text-transparent"
>
  ARTICLES
</span>
<hr class="w-[274px]  border border-[#041E42] opacity-10 rotate-0 mt-[4px]" />


  <h3
  class=" h-[29px]
         font-['Montserrat']
         font-bold
         text-[24px]
         leading-[120%]
         tracking-[-0.02em]
         text-[#0C59C1]
         mt-2"
>
  {{ article.title }}
</h3>


 <p
  class="w-[274px] h-[70px]
         
         text-[20px]
         leading-[120%]
         tracking-[0]
         
         text-justify
         mt-2"
>
  {{ article.excerpt }}
</p>


  <button
  class="mt-4 w-[140px] h-[30px] px-4 font-bold flex items-center justify-center gap-2
         bg-gradient-to-r from-[#FFCC00] to-[#F7A500]"
>
  LIRE PLUS →
</button>

</div>

          </div>
        </div>

        <!-- GUIDES -->
        <div v-if="activeTab === 'guides'" class="space-y-[20px]">
          <div
            v-for="(guide, index) in guides"
            :key="index"
            class="w-[680px] flex flex-col
                   border-r-[9px] border-[#0C59C1]
                   hover:bg-[#FFF8E6] p-[20px]"
          >
            <h2 class="text-[#0C59C1] font-bold text-[20px] mb-4">
              {{ guide.title }}
            </h2>

            <div class="flex justify-end gap-4 border-t pt-4">
              <button class="btn-blue">
                <img :src="iconBlue" class="w-5" /> Télécharger
              </button>
              <button class="btn-red">
                <img :src="iconRed" class="w-5" /> Télécharger
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- PAGINATION -->
    <div class="flex justify-center mt-10">
      <div class="flex gap-4 items-center">
        <button class="p-btn">‹</button>
        <button class="page-btn active">1</button>
        <button class="page-btn">2</button>
        <button class="page-btn">3</button>
        <button class="p-btn">›</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

import iconBlue from '@/assets/Ressources/file-earmark-pdf.png'
import iconRed from '@/assets/Ressources/file-earmark-word.png'

import article1 from '@/assets/Ressources/e16f82ea8493fa3c0a59e68ac67a43cd229f90f6.jpg'
import article2 from '@/assets/Ressources/e16f82ea8493fa3c0a59e68ac67a43cd229f90f6.jpg'
import article3 from '@/assets/Ressources/e16f82ea8493fa3c0a59e68ac67a43cd229f90f6.jpg'

const activeTab = ref('guides')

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
    excerpt: 'La configuration technique de votre ordinateur n’a pas de secret ! Votre ordinateur est r…',
    image: article1,
  },
  {
    title: 'Comprendre mes tra...',
    excerpt: 'La configuration technique de votre ordinateur n’a pas de secret ! Votre ordinateur est r…',
    image: article2,
  },
  {
    title: 'Comprendre mes tra...',
    excerpt: 'La configuration technique de votre ordinateur n’a pas de secret ! Votre ordinateur est r…',
    image: article3,
  },
  {
    title: 'Comprendre mes tra...',
    excerpt: 'La configuration technique de votre ordinateur n’a pas de secret ! Votre ordinateur est r…',
    image: article1,
  },
]

const menuClass = (tab) =>
  `w-[289px] h-[44px] flex items-center justify-between px-4 rounded
   text-[20px] transition-colors duration-200
   ${
     activeTab.value === tab
       ? 'bg-white text-[#0C59C1]'
       : 'text-white border-b border-blue-400 hover:bg-[#E7EEF8]/20'
   }`
</script>

<style scoped>
.btn-blue {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px 20px;
  border-radius: 10px;
  color: white;
  background: linear-gradient(90deg, #0c59c1, #1c448a);
}

.btn-red {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px 20px;
  border-radius: 10px;
  color: white;
  background: linear-gradient(90deg, #f40522, #b90423);
}

.page-btn {
  width: 32px;
  height: 46px;
  padding: 10px;
  border-radius: 8px;
  background: #e0ecff;
  color: #0c59c1;
}


.p-btn {
  width: 40px;
  height: 40px;
  padding: 10px;
  border-radius: 32px;
  background: #B7D4F9;
  color: #0c59c1;
}


.page-btn.active {
  background: #facc15;
  color: black;
  font-weight: bold;
}




</style>
