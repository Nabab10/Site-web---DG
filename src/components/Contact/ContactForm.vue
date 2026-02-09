<template>
  <section class="px-[24px] py-[24px] md:px-[88px] md:py-[48px] lg:py-[80px] flex items-center justify-center">
    <div class="w-full max-w-[1230px]">

      <!-- GRID FORMULAIRE + MAP -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-[32px] md:gap-[74px] items-stretch">
        <!-- FORMULAIRE -->
        <div class="w-full flex flex-col gap-[32px]">
          <div class="flex flex-col gap-[19px]">
            <h2 class="font-bevietnam font-extrabold text-[32px] md:text-[40px] text-[#030C5B]">
              Contactez-nous
            </h2>
            <p class="font-albert font-medium text-[18px] md:text-[24px] text-gray-700">
              Remplissez le formulaire ci-dessous et notre équipe vous répondra dans les plus brefs délais.
            </p>
          </div>

          <form @submit.prevent="handleSubmit" class="flex flex-col gap-[24px] md:gap-[31px]">
            <!-- champs -->
            <div>
              <label for="nomPrenom" class="block text-sm font-medium text-[#030C5B] mb-2">
                Nom et prénom *
              </label>
              <input id="nomPrenom" v-model="formData.nomPrenom" type="text" class="input" placeholder="Votre nom et prénom" />
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-[#030C5B] mb-2">
                Email *
              </label>
              <input id="email" v-model="formData.email" type="email" class="input" placeholder="votre.email@exemple.com" />
            </div>

            <div>
              <label for="description" class="block text-sm font-medium text-[#030C5B] mb-2">
                Message *
              </label>
              <textarea id="description" v-model="formData.description" rows="5" class="textarea" placeholder="Votre message..."></textarea>
            </div>

            <button type="submit" :disabled="isSubmitting" class="btn w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed">
              <span v-if="!isSubmitting">Envoyer</span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                  </path>
                </svg>
                Envoi en cours...
              </span>
            </button>
          </form>
        </div>

        <!-- MAP -->
        <div class="w-full h-[400px] md:h-[600px] lg:h-[700px]">
          <div class="w-full h-full rounded-lg overflow-hidden shadow-lg border-2 border-[#030C5B]">
            <iframe
              src="https://www.google.com/maps?q=6.4459738,2.2808415&hl=fr&z=15&output=embed"
              width="100%"
              height="100%"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              class="w-full h-full grayscale"
              title="Localisation DELCOM Group - Ouèdo, Cité Béthel, Villa 24K, Abomey-Calavi, Bénin"
            ></iframe>
          </div>
        </div>
      </div>

      <!-- ====== NOS COORDONNÉES (TOUTE LA LARGEUR) ====== -->
      <div class="mt-8 pt-8 border-t">
        <h3 class="font-bevietnam font-bold text-[24px] md:text-[28px] text-[#030C5B] mb-6">
          Nos coordonnées
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Adresse -->
          <div class="p-5 bg-gray-50 border border-gray-200 rounded-lg min-h-[260px]">
            <div class="flex items-center gap-3 mb-4">
              <svg class="w-6 h-6 text-[#F2DA46] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h6 class="font-bevietnam font-bold text-[18px] text-[#030C5B]">Adresse du bureau</h6>
            </div>
            <div class="flex items-center gap-2 mb-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/0a/Flag_of_Benin.svg"
                alt="Drapeau Bénin" class="w-5 h-5 rounded-full object-cover" />
              <span class="font-semibold text-[#030C5B]">Bénin :</span>
            </div>
            <address class="text-gray-700 mb-2 not-italic">
              Ouèdo, Cité Béthel, Villa 24K – Abomey-Calavi
            </address>
            <p class="text-sm text-gray-600 mb-0">
              AGRÉMENT N°2022-254/ARCEP/PT/SE/DJPC/DAR/DCT/GU
            </p>
          </div>

          <!-- Email -->
          <div class="p-5 bg-gray-50 border border-gray-200 rounded-lg min-h-[260px]">
            <div class="flex items-center gap-3 mb-3">
              <svg class="w-6 h-6 text-[#F2DA46] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <h6 class="font-bevietnam font-bold text-[18px] text-[#030C5B]">Envoyez-nous un email</h6>
            </div>
            <p class="text-gray-700 mb-3">
              Nous sommes à votre écoute et répondons à toutes vos demandes sous 24 heures.
            </p>
            <a href="mailto:infos@delcomgroup-tech.com"
              class="text-[#030C5B] hover:text-[#F2DA46] underline font-medium transition-colors">
              infos@delcomgroup-tech.com
            </a>
          </div>

          <!-- Téléphone -->
          <div class="p-5 bg-gray-50 border border-gray-200 rounded-lg min-h-[260px]">
            <div class="flex items-center gap-3 mb-3">
              <svg class="w-6 h-6 text-[#F2DA46] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <h6 class="font-bevietnam font-bold text-[18px] text-[#030C5B]">Appelez-nous</h6>
            </div>
            <p class="text-gray-700 mb-3">
              Travaillons ensemble vers un objectif commun - contactez-nous !
            </p>
            <a href="tel:+2290191134880"
              class="text-[#030C5B] hover:text-[#F2DA46] underline font-medium transition-colors block mb-2">
              (00229) 01 91 13 48 80
            </a>
            <p class="text-gray-500 mt-4">
              Site internet :
              <a href="https://delcomgroup-tech.com" class="text-[#030C5B] underline">
                delcomgroup-tech.com
              </a>
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>


<script setup>
import { computed } from 'vue'
import { useContactStore } from '@/stores/contact.store'

const contactStore = useContactStore()

const formData = computed(() => contactStore.formData)
const isSubmitting = computed(() => contactStore.isSubmitting)

const handleSubmit = async () => {
  try {
    await contactStore.submitContactForm()
  } catch (error) {
    // Les erreurs sont déjà gérées par le store avec les toasts
    console.error('Erreur lors de l\'envoi du formulaire:', error)
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&display=swap');

.font-bevietnam {
  font-family: 'Be Vietnam Pro', sans-serif;
}

.font-albert {
  font-family: 'Albert Sans', sans-serif;
}

.input {
  @apply w-full h-[54px] px-[20px] md:px-[30px] rounded-[5px]
         border-[2px] border-[#030C5B] bg-white
         outline-none text-[16px] md:text-[20px]
         focus:ring-2 focus:ring-[#F2DA46] focus:border-[#F2DA46]
         transition-all;
}

.textarea {
  @apply w-full h-[150px] md:h-[200px]
         px-[20px] md:px-[30px] py-[18px] rounded-[5px]
         border-[2px] border-[#030C5B] bg-white
         outline-none text-[16px] md:text-[20px] resize-none
         focus:ring-2 focus:ring-[#F2DA46] focus:border-[#F2DA46]
         transition-all;
}

.btn {
  @apply w-[120px] md:w-[136px] h-[46px] rounded-[5px]
         bg-[#030C5B] text-white text-[18px] md:text-[22px]
         font-semibold hover:bg-[#0a1a6b] transition-all
         flex items-center justify-center;
}
</style>

