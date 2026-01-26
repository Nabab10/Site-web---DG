<template>
  <button
    v-if="isVisible"
    @click="scrollToTop"
    class="fixed bottom-[100px] right-6 z-40 w-14 h-14 bg-[#030C5B] hover:bg-[#0a1f7a] rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
    aria-label="Retour en haut"
  >
    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
  </button>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isVisible = ref(false)

const handleScroll = () => {
  // Afficher le bouton après avoir scrollé de 300px
  isVisible.value = window.scrollY > 300
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // Vérifier la position initiale
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
</style>

