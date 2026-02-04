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
        </div>

        <!-- Colonne 2: Quick Links -->
        <div class="flex flex-col gap-4">
          <h3 class="text-white font-bold text-base mb-2">Liens Utiles</h3>
          <div class="flex flex-col gap-3">
            <router-link to="/a-propos" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">A propos</router-link>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Contactez-nous</a>
            <router-link to="/expertise" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Notre expertise</router-link>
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
          <p>Copyright © 2024 DELCOM. Tous droits réservés.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 text-center md:text-right">
          <router-link to="/mention_legale" class="hover:text-white transition-colors duration-300">
            Mentions légales
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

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
    // Ici vous pouvez ajouter votre logique d'envoi (API, email, etc.)
    // Pour l'instant, on simule un envoi
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Réinitialiser le formulaire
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
