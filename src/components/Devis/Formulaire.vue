<template>
  <section
    class="w-[1440px] px-[88px] py-[48px]
           flex items-center justify-center bg-[#F6F7FF]"
  >
    <!-- IMPORTANT : items-stretch -->
    <div
      class="w-full grid grid-cols-1 lg:grid-cols-2
             gap-[74px] items-stretch"
    >

      <!-- LEFT -->
      <div
        class="w-[595px] h-[819px]
               flex flex-col justify-between"
      >

        <!-- TITRE -->
        <div class="flex flex-col gap-[19px]">
          <h2 class="font-bevietnam font-extrabold text-[40px]">
            Demander un devis
          </h2>
          <p class="font-albert font-medium text-[24px]">
            Contactez un de nos consultants et tirez profit de votre entreprise dès aujourd’hui !
          </p>
        </div>

        <!-- PROGRESS -->
        <div class="w-[646px] flex flex-col gap-[13px]">
          <div class="relative w-[646px] h-[31px]">

            <!-- BAR -->
            <div
              class="absolute top-[16px] left-0 w-full h-[7px] rounded-[10px]"
              :style="{ background: progressBackground }"
            ></div>

            <!-- DOT 1 -->
            <button
              @click="goToStep(1)"
              class="absolute top-[4px] left-[79px] w-[31px] h-[31px] rounded-full"
              :class="currentStep >= 1 ? 'bg-[#030C5B]' : 'bg-[#AAAAAA]'"
            ></button>

            <!-- DOT 2 -->
            <button
              @click="goToStep(2)"
              class="absolute top-[4px] left-[307px] w-[31px] h-[31px] rounded-full"
              :class="currentStep >= 2 ? 'bg-[#030C5B]' : 'bg-[#AAAAAA]'"
            ></button>

            <!-- DOT 3 -->
            <button
              @click="goToStep(3)"
              class="absolute top-[4px] left-[536px] w-[31px] h-[31px] rounded-full"
              :class="currentStep === 3 ? 'bg-[#030C5B]' : 'bg-[#AAAAAA]'"
            ></button>
          </div>

          <!-- LABELS -->
          <div class="flex justify-between text-[15px]">
            <span :class="currentStep >= 1 ? 'text-[#030C5B]' : 'text-[#AAAAAA]'">
              Coordonnées
            </span>
            <span :class="currentStep >= 2 ? 'text-[#030C5B]' : 'text-[#AAAAAA]'">
              Services
            </span>
            <span :class="currentStep === 3 ? 'text-[#030C5B]' : 'text-[#AAAAAA]'">
              Autres informations
            </span>
          </div>
        </div>

        <!-- FORM CONTAINER (hauteur fixe) -->
        <div class="h-[471px]">

          <!-- STEP 1 -->
          <form v-if="currentStep === 1" class="flex flex-col gap-[31px]">
            <input class="input" placeholder="Nom" />
            <input class="input" placeholder="Prénoms" />
            <input class="input" placeholder="Adresse Email" />
            <input class="input" placeholder="Pays" />
            <input class="input" placeholder="Ville/quartier" />

            <button type="button" @click="nextStep" class="btn">
              Suivant
            </button>
          </form>

          <!-- STEP 2 -->
          <form v-if="currentStep === 2" class="flex flex-col gap-[31px]">
            <select class="input">
              <option>Service</option>
              <option>Développement web</option>
              <option>Design UI/UX</option>
              <option>Marketing</option>
            </select>

            <textarea
  class="textarea"
  placeholder="Décrivez ce que vous voulez"
></textarea>



            <button type="button" @click="nextStep" class="btn">
              Suivant
            </button>
          </form>

          <!-- STEP 3 -->
          <form v-if="currentStep === 3" class="flex flex-col gap-[31px]">
            <input class="input" placeholder="Délai souhaité" />

            <select class="input">
              <option>Avez-vous un cahier de charge ?</option>
              <option>Oui</option>
              <option>Non</option>
            </select>

            <button type="submit" class="btn">
              Envoyé
            </button>
          </form>

        </div>
      </div>

      <!-- RIGHT IMAGE (TAILLE FIXE) -->
      <div
  class="w-[595px] h-[819px]
         flex items-start justify-center"
>
  <img
    src="/src/assets/images/cbd57149c6a7935980641c0c9402c762b21ddaf0.jpg"
    alt="Contact"
    class="w-[563px] h-[668px] object-cover rounded-md"
  />
</div>


    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentStep = ref(1)

const goToStep = (step) => {
  currentStep.value = step
}

const nextStep = () => {
  if (currentStep.value < 3) currentStep.value++
}

const progressBackground = computed(() => {
  if (currentStep.value === 1)
    return 'linear-gradient(90deg,#030C5B 16.83%,#AAAAAA 16.84%)'
  if (currentStep.value === 2)
    return 'linear-gradient(90deg,#030C5B 50%,#AAAAAA 50%)'
  return '#030C5B'
})
</script>

<style scoped>
.input {
  @apply w-[548px] h-[54px] px-[30px] rounded-[5px]
         border-[2px] border-[#030C5B]
         bg-[#F6F7FF] outline-none text-[20px];
}

.textarea {
  @apply w-[548px] h-[200px] px-[30px] py-[18px]
         rounded-[5px] border-[2px] border-[#030C5B]
         bg-[#F6F7FF] outline-none text-[20px]
         resize-none;
}

.btn {
  @apply w-[136px] h-[46px] rounded-[5px]
         bg-[#030C5B] text-white text-[22px]
         font-semibold;
}
</style>
