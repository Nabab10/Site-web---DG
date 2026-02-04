<template>
  <footer class="w-full text-white bg-gradient-to-b from-[#1a3db8] to-[#0d1f5f] font-['Be_Vietnam_Pro']">
    <div class="w-full max-w-[1490px] mx-auto px-5 md:px-10 lg:px-20 py-12 md:py-16">
      <!-- 4 colonnes principales -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-8 mb-8">
        <!-- Colonne 1: Informations Entreprise -->
        <div class="flex flex-col gap-4">
          <div class="flex items-center">
            <img
              src="@/assets/logos/logo_dark.png"
              alt="Delcom Logo"
              class="h-[61px] w-auto object-contain"
            />
          </div>
          <p class="text-sm leading-6 text-white/90">
            DELCOM est une entreprise spécialisée dans les domaines des réseaux informatiques et de télécommunications, la formation pratique, ainsi que les mesures d'expositions aux ondes électromagnétiques.
          </p>
          <!-- Réseaux sociaux -->
          <div class="flex gap-3 mt-2">
            <a 
              href="https://m.facebook.com/delcomBj/" 
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 bg-white/10 hover:bg-[#1877F2] rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 border border-white/20 hover:border-[#1877F2]"
              title="Facebook"
            >
              <svg class="w-5 h-5 text-white hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a 
              href="https://www.instagram.com/delcomgrouptech?igsh=MTQ3bmo5eHFlNTJkNA==" 
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 bg-white/10 hover:bg-gradient-to-r hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#FCB045] rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 border border-white/20"
              title="Instagram"
            >
              <svg class="w-5 h-5 text-white hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a 
              href="https://www.linkedin.com/company/delcomtech/" 
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 bg-white/10 hover:bg-[#0077B5] rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 border border-white/20 hover:border-[#0077B5]"
              title="LinkedIn"
            >
              <svg class="w-5 h-5 text-white hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Colonne 2: Quick Links -->
        <div class="flex flex-col gap-4">
          <h3 class="text-white font-bold text-base mb-2">Liens Utiles</h3>
          <div class="flex flex-col gap-3">
            <router-link to="/a-propos" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">A propos</router-link>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Contactez-nous</a>
            <router-link to="/expertise" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Nos services</router-link>
            <router-link to="/formation" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Formations</router-link>
            <router-link to="/ressource" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Ressources</router-link>
            <router-link to="/reference" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Références</router-link>
          </div>
        </div>

        <!-- Colonne 3: Community -->
        <div class="flex flex-col gap-4">
          <h3 class="text-white font-bold text-base mb-2">Communauté</h3>
          <div class="flex flex-col gap-3">
            <router-link to="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Documents</router-link>
            <router-link to="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm flex items-center gap-1">
              Supports
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </router-link>
            <span @click="scrollToFaq" class="text-white/90 hover:text-white transition-colors duration-300 text-sm cursor-pointer">FAQs</span>
            <a href="https://delcomgroup-tech.org/" target="_blank" rel="noopener noreferrer" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Actualités et blogs</a>
            <router-link to="/condition" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Conditions d'utilisation</router-link>
            <router-link to="/cookies" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Politique des cookies</router-link>
          </div>
        </div>

        <!-- Colonne 4: Formulaire de contact -->
        <div class="flex flex-col gap-4">
          <h3 class="text-white font-bold text-base mb-2">Contactez-nous</h3>
          <form @submit.prevent="handleSubmit" class="flex flex-col gap-3">
            <div>
              <label for="nomPrenom" class="block text-xs font-medium text-white/90 mb-1">Nom et prénom *</label>
              <input
                id="nomPrenom"
                v-model="formData.nomPrenom"
                type="text"
                required
                class="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#F2DA46] focus:border-[#F2DA46] transition-all"
                placeholder="Votre nom et prénom"
              />
            </div>
            <div>
              <label for="email" class="block text-xs font-medium text-white/90 mb-1">Email *</label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                required
                class="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#F2DA46] focus:border-[#F2DA46] transition-all"
                placeholder="votre.email@exemple.com"
              />
            </div>
            <div>
              <label for="description" class="block text-xs font-medium text-white/90 mb-1">Message *</label>
              <textarea
                id="description"
                v-model="formData.description"
                required
                rows="3"
                class="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#F2DA46] focus:border-[#F2DA46] transition-all resize-none"
                placeholder="Votre message..."
              ></textarea>
            </div>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full px-4 py-2 bg-[#F2DA46] hover:bg-[#e6c93d] text-[#030C5B] font-bold text-sm rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-1"
            >
              <span v-if="!isSubmitting">Envoyer</span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Envoi...
              </span>
            </button>
            <div v-if="submitMessage" class="mt-1">
              <p :class="submitMessage.type === 'success' ? 'text-green-400' : 'text-red-400'" class="text-xs text-center">
                {{ submitMessage.text }}
              </p>
            </div>
          </form>
        </div>
      </div>

      <!-- Ligne de séparation -->
      <hr class="border-t border-white/20 my-6" />
      <!-- Section copyright -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
        <div class="text-center md:text-left">
          <p>Copyright © {{ currentYear }} DELCOM. Tous droits réservés.</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// Année actuelle dynamique
const currentYear = computed(() => new Date().getFullYear())

const formData = ref({
  nomPrenom: '',
  email: '',
  description: ''
})

const isSubmitting = ref(false)
const submitMessage = ref(null)

const scrollToFaq = () => {
  if (route.path !== '/') {
    router.push('/').then(() => {
      setTimeout(() => {
        const faqSection = document.getElementById('faq')
        if (faqSection) {
          faqSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    })
  } else {
    const faqSection = document.getElementById('faq')
    if (faqSection) {
      faqSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}

const handleSubmit = async () => {
  isSubmitting.value = true
  submitMessage.value = null

  try {
    await new Promise(resolve => setTimeout(resolve, 1500))
    formData.value = {
      nomPrenom: '',
      email: '',
      description: ''
    }

    submitMessage.value = {
      type: 'success',
      text: 'Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.'
    }

    // Masquer le message après 5 secondes
    setTimeout(() => {
      submitMessage.value = null
    }, 5000)
  } catch (error) {
    submitMessage.value = {
      type: 'error',
      text: 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.'
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
</style>
