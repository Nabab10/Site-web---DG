<template>
  <section class="w-full px-6 py-10 bg-white/60">

    <!-- Search -->
    <div
      class="max-w-[1440px] w-full mx-auto
             flex items-center gap-5
             pt-[5px]  pl-[180px] pr-[180px]
             rounded-[10px] bg-white/60 mb-8"
    >
      <div class="relative w-full">
        <input
          type="text"
          placeholder="Rechercher"
          class="w-[976px] h-[44px]
                 py-[10px] px-[20px] pl-[48px]
                 rounded-[10px]
                 border-[1.5px] border-[#6C6C6C7A]
                 bg-white
                 focus:outline-none
                 placeholder:text-gray-500"
        />

        <div
          class="absolute top-[12.04px] left-[9.04px]
                 w-[25.9167px] h-[25.9167px]
                 flex items-center justify-center"
        >
          <svg
            class="w-[25.9167px] h-[25.9167px] text-[#1C448A]"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 21l-4.35-4.35M16 11a5 5 0 11-10 0 5 5 0 0110 0z"
            />
          </svg>
        </div>
      </div>

      <select
        class="w-[84px] h-[44px]
               rounded-[6px]
               bg-gradient-to-r from-[#0C59C1] to-[#1C448A]
               text-white font-medium"
      >
        <option>Type</option>
      </select>
    </div>

    <!-- Cards (INCHANGÉES) -->
    <div
      class="max-w-[1440px] w-full mx-auto
             grid grid-cols-1 md:grid-cols-2
             gap-[50px]
             pl-[130px] pr-[130px] pb-[64px]"
    >
      <div
        v-for="i in paginatedCards"
        :key="i"
        class="w-[525px] h-[660px]
               py-[30px] px-[48px]
               rounded-[10px]
               bg-white
               shadow-[0_0_12px_#00000040]
               flex flex-col justify-between"
      >
        <!-- ⚠️ contenu des cards strictement inchangé -->
        <div>
          <div class="flex justify-center mb-4">
            <img
              :src="logo"
              alt="Réseau Africain"
              class="w-[428px] h-[216px] object-contain"
            />
          </div>

          <div class="w-[429px] h-[406.0001px] flex flex-col gap-[8px] p-[10px]">
            <h2 class="w-[409px] h-[156px] font-bold text-[30px]">
              Statuts du Réseau Africain des Autorités de Protection des Données Personnelles
            </h2>

            <hr class="border-t border-gray-300" />

            <div class="w-[409px] h-[75px] text-[18px]">
              <p>Client/Autorité:</p>
              <p>Période:</p>
              <p>Zone:</p>
            </div>

            <div>
              <div class="flex w-[409px] gap-[17px] mb-4 justify-center mx-auto">
                <button class="w-[143px] h-[52px] rounded-[10px] bg-gradient-to-r from-[#F40522] to-[#B90423] text-white">
                  <img :src="downloadRed" class="w-5 h-5 inline" /> Télécharger
                </button>
                <button class="w-[143px] h-[52px] rounded-[10px] bg-gradient-to-r from-[#0C59C1] to-[#1C448A] text-white">
                  <img :src="downloadBlue" class="w-5 h-5 inline" /> Télécharger
                </button>
              </div>

              <hr class="border-t border-gray-300 my-4" />

              <div class="flex justify-end">
                <a class="text-[#0C59C1] hover:text-[#F7A500] font-bold uppercase">
                  EN SAVOIR PLUS →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination (design inchangé) -->
    <div class="flex justify-center items-center gap-2 mt-10">

      <button @click="prevPage" :disabled="currentPage === 1"
        class="w-[38px] h-[38px] rounded-full bg-[#B7D4F9] disabled:opacity-40">
        ‹
      </button>

      <div class="flex gap-[10px]">
        <button
          v-for="page in totalPages"
          :key="page"
          @click="goToPage(page)"
          class="w-[29px] h-[46px] rounded-[8px] font-semibold"
          :class="page === currentPage ? 'bg-[#FFCE00]' : 'bg-[#E7EEF8]'"
        >
          {{ page }}
        </button>
      </div>

      <button @click="nextPage" :disabled="currentPage === totalPages"
        class="w-[38px] h-[38px] rounded-full bg-[#B7D4F9] disabled:opacity-40">
        ›
      </button>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

import logo from '@/assets/References/a727b9d5ed45da62d90e9e5147106250ddff568b.jpg'
import downloadRed from '@/assets/References/file-earmark-pdf.png'
import downloadBlue from '@/assets/References/file-earmark-word.png'

// 👉 nombre TOTAL de cards
const totalCards = ref(12)

// pagination
const currentPage = ref(1)
const itemsPerPage = 4

const totalPages = computed(() =>
  Math.ceil(totalCards.value / itemsPerPage)
)

const paginatedCards = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return Array.from({ length: itemsPerPage })
    .map((_, i) => start + i + 1)
    .filter(i => i <= totalCards.value)
})

const goToPage = (page) => currentPage.value = page
const prevPage = () => currentPage.value--
const nextPage = () => currentPage.value++
</script>
