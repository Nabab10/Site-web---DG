<template>
  <div v-if="isLoading" class="loading-bar-container">
    <div class="loading-bar" :style="{ width: progress + '%' }"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'

const isLoading = ref(false)
const progress = ref(0)
let progressInterval = null
let finishTimeout = null

const router = useRouter()

function startLoading() {
  // Réinitialiser si déjà en cours
  if (progressInterval) {
    clearInterval(progressInterval)
  }
  if (finishTimeout) {
    clearTimeout(finishTimeout)
  }
  
  isLoading.value = true
  progress.value = 0
  
  // Simulation de progression
  progressInterval = setInterval(() => {
    if (progress.value < 90) {
      // Augmentation progressive jusqu'à 90%
      const increment = Math.random() * 15 + 5
      progress.value = Math.min(90, progress.value + increment)
    }
  }, 100)
}

function finishLoading() {
  // Aller à 100% rapidement
  progress.value = 100
  
  finishTimeout = setTimeout(() => {
    if (progressInterval) {
      clearInterval(progressInterval)
      progressInterval = null
    }
    isLoading.value = false
    progress.value = 0
  }, 300)
}

// Écouter les changements de route
router.beforeEach((to, from, next) => {
  if (from.name && from.name !== to.name) {
    startLoading()
  }
  next()
})

router.afterEach(() => {
  finishLoading()
})

onMounted(() => {
  // S'assurer que la barre n'est pas visible au chargement initial
  isLoading.value = false
})

onBeforeUnmount(() => {
  if (progressInterval) {
    clearInterval(progressInterval)
  }
  if (finishTimeout) {
    clearTimeout(finishTimeout)
  }
})
</script>

<style scoped>
.loading-bar-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  z-index: 9999;
  background-color: transparent;
  overflow: hidden;
}

.loading-bar {
  height: 100%;
  background: linear-gradient(90deg, #F2DA46 0%, #FFD700 50%, #F2DA46 100%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  transition: width 0.3s ease;
  box-shadow: 0 0 10px rgba(242, 218, 70, 0.5);
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}
</style>

