<template>
  <Transition name="slide-up">
    <div
      v-if="!cookieConsent"
      class="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-[#030C5B] shadow-lg"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <!-- Texte et liens -->
          <div class="flex-1">
            <p class="text-sm sm:text-base text-gray-700 leading-relaxed">
              Nous utilisons des cookies pour améliorer votre expérience sur notre site. 
              En continuant à naviguer, vous acceptez notre utilisation des cookies. 
              <router-link 
                to="/mention_legale" 
                class="text-[#030C5B] hover:text-[#0619C1] font-semibold underline transition-colors"
              >
                Conditions d'utilisation
              </router-link>
            </p>
          </div>

          <!-- Boutons d'action -->
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-3 w-full sm:w-auto">
            <button
              @click="acceptCookies"
              class="px-6 py-2.5 bg-[#030C5B] hover:bg-[#0619C1] text-white rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg"
            >
              J'accepte
            </button>
            <button
              @click="rejectCookies"
              class="px-6 py-2.5 bg-white hover:bg-gray-50 text-[#030C5B] border-2 border-[#030C5B] rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 hover:scale-105"
            >
              Refuser
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const cookieConsent = ref(false)

onMounted(() => {
  // Vérifier si l'utilisateur a déjà donné son consentement
  const consent = localStorage.getItem('cookieConsent')
  if (consent === 'accepted' || consent === 'rejected') {
    cookieConsent.value = true
  }
})

function acceptCookies() {
  localStorage.setItem('cookieConsent', 'accepted')
  cookieConsent.value = true
}

function rejectCookies() {
  localStorage.setItem('cookieConsent', 'rejected')
  cookieConsent.value = true
}
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease-out;
}

.slide-up-enter-from {
  transform: translateY(100%);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

.slide-up-enter-to,
.slide-up-leave-from {
  transform: translateY(0);
  opacity: 1;
}
</style>

