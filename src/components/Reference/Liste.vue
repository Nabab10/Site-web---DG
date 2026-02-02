<template>
  <section
    ref="sectionRef"
    class="w-full px-4 sm:px-5 md:px-6 lg:px-6 xl:px-6 py-6 sm:py-8 md:py-10 lg:py-10 bg-white/60"
  >
    <!-- Search -->
    <div
      :class="[
        'max-w-[95%] sm:max-w-[90%] md:max-w-[95%] lg:max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-5 pt-1 sm:pt-2 md:pt-[5px] px-4 sm:px-6 md:px-10 lg:pl-[100px] lg:pr-[100px] xl:pl-[180px] xl:pr-[180px] rounded-[10px] bg-white/60 mb-6 sm:mb-7 md:mb-8',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      ]"
    >
      <div class="relative w-full sm:w-[70%] md:w-[75%] lg:w-[80%]">
        <input
          type="text"
          placeholder="Rechercher"
          class="w-full sm:w-[90%] md:w-[95%] lg:w-[976px] h-[40px] sm:h-[42px] md:h-[44px]
                 py-2 sm:py-[10px] px-4 sm:px-[20px] pl-10 sm:pl-[48px]
                 rounded-[10px]
                 border-[1.5px] border-[#6C6C6C7A]
                 bg-white
                 focus:outline-none
                 placeholder:text-[14px] sm:placeholder:text-[16px] placeholder:text-gray-500"
        />

        <div
          class="absolute top-2.5 sm:top-[12.04px] left-2 sm:left-[9.04px]
                 w-4 sm:w-[25.9167px] h-4 sm:h-[25.9167px]
                 flex items-center justify-center"
        >
          <svg
            class="w-4 sm:w-[25.9167px] h-4 sm:h-[25.9167px] text-[#1C448A]"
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
        class="w-[80px] sm:w-[84px] h-[40px] sm:h-[44px]
               rounded-[6px]
               bg-gradient-to-r from-[#0C59C1] to-[#1C448A]
               text-[12px] sm:text-[14px] text-white font-medium
               mt-2 sm:mt-0"
      >
        <option>Type</option>
      </select>
    </div>

    <!-- Cards -->
    <div
      class="max-w-[95%] sm:max-w-[90%] md:max-w-[95%] lg:max-w-[1440px] w-full mx-auto
             grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2
             gap-4 sm:gap-6 md:gap-[30px] lg:gap-[50px]
             px-4 sm:px-6 md:px-10 lg:pl-[80px] lg:pr-[80px] xl:pl-[130px] xl:pr-[130px] pb-10 sm:pb-12 md:pb-14 lg:pb-[64px]"
    >
      <div
        v-for="(i, index) in paginatedCards"
        :key="i"
        :style="{ transitionDelay: `${index * 150}ms` }"
        :class="[
          'w-full sm:w-[95%] md:w-[98%] lg:w-[525px] h-auto sm:h-[600px] md:h-[630px] lg:h-[660px] py-4 sm:py-5 md:py-6 lg:py-[30px] px-4 sm:px-6 md:px-8 lg:px-[48px] rounded-[10px] bg-white shadow-[0_0_12px_#00000040] flex flex-col justify-between',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        ]"
      >
        <div>
          <div class="flex justify-center mb-3 sm:mb-4">
            <img
              :src="logo"
              alt="Réseau Africain"
              class="w-[90%] sm:w-[92%] md:w-[95%] lg:w-[428px] h-auto sm:h-[180px] md:h-[200px] lg:h-[216px] object-contain"
            />
          </div>

          <div class="w-full sm:w-[92%] md:w-[95%] lg:w-[429px] h-auto flex flex-col gap-2 sm:gap-[8px] p-2 sm:p-[10px]">
            <h2 class="w-full text-[18px] sm:text-[20px] md:text-[24px] lg:text-[30px] font-bold lg:h-[156px]">
              Statuts du Réseau Africain des Autorités de Protection des Données Personnelles
            </h2>

            <hr class="border-t border-gray-300 my-2 sm:my-3" />

            <div class="w-full text-[14px] sm:text-[16px] md:text-[17px] lg:text-[18px] lg:h-[75px]">
              <p>Client/Autorité:</p>
              <p>Période:</p>
              <p>Zone:</p>
            </div>

            <div>
              <div class="flex w-full gap-2 sm:gap-[10px] md:gap-[17px] mb-3 sm:mb-4 justify-center mx-auto">
                <button class="w-[120px] sm:w-[130px] md:w-[135px] lg:w-[143px] h-[40px] sm:h-[45px] md:h-[48px] lg:h-[52px] rounded-[10px] bg-gradient-to-r from-[#F40522] to-[#B90423] text-[12px] sm:text-[14px] md:text-[15px] lg:text-[16px] text-white">
                  <img :src="downloadRed" class="w-4 h-4 sm:w-5 sm:h-5 inline" /> Télécharger
                </button>
                <button class="w-[120px] sm:w-[130px] md:w-[135px] lg:w-[143px] h-[40px] sm:h-[45px] md:h-[48px] lg:h-[52px] rounded-[10px] bg-gradient-to-r from-[#0C59C1] to-[#1C448A] text-[12px] sm:text-[14px] md:text-[15px] lg:text-[16px] text-white">
                  <img :src="downloadBlue" class="w-4 h-4 sm:w-5 sm:h-5 inline" /> Télécharger
                </button>
              </div>

              <hr class="border-t border-gray-300 my-3 sm:my-4" />

              <div class="flex justify-end">
                <a class="text-[12px] sm:text-[14px] md:text-[15px] lg:text-[16px] text-[#0C59C1] hover:text-[#F7A500] font-bold uppercase">
                  EN SAVOIR PLUS →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="flex justify-center items-center gap-2 mt-6 sm:mt-8 md:mt-10">
      <button @click="prevPage" :disabled="currentPage === 1"
        class="w-[32px] sm:w-[35px] md:w-[38px] h-[32px] sm:h-[35px] md:h-[38px] rounded-full bg-[#B7D4F9] disabled:opacity-40 text-[12px] sm:text-[14px]">
        ‹
      </button>

      <div class="flex gap-2 sm:gap-[8px] md:gap-[10px]">
        <button
          v-for="page in totalPages"
          :key="page"
          @click="goToPage(page)"
          class="w-[24px] sm:w-[26px] md:w-[29px] h-[34px] sm:h-[38px] md:h-[46px] rounded-[8px] text-[12px] sm:text-[14px] font-semibold"
          :class="page === currentPage ? 'bg-[#FFCE00]' : 'bg-[#E7EEF8]'"
        >
          {{ page }}
        </button>
      </div>

      <button @click="nextPage" :disabled="currentPage === totalPages"
        class="w-[32px] sm:w-[35px] md:w-[38px] h-[32px] sm:h-[35px] md:h-[38px] rounded-full bg-[#B7D4F9] disabled:opacity-40 text-[12px] sm:text-[14px]">
        ›
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import logo from '@/assets/References/a727b9d5ed45da62d90e9e5147106250ddff568b.jpg'
import downloadRed from '@/assets/References/file-earmark-pdf.png'
import downloadBlue from '@/assets/References/file-earmark-word.png'

// Animation scroll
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

// Nombre total de cartes
const totalCards = ref(12)

// Pagination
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
