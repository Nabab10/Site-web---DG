<template>
  <section
    class="px-[24px] py-[24px] md:px-[88px] md:py-[48px]
           flex items-center justify-center bg-[#F6F7FF]"
  >
    <div
      class="w-full grid grid-cols-1 lg:grid-cols-2
             gap-[32px] md:gap-[74px] items-stretch"
    >
      <!-- LEFT -->
      <div
        class="w-full md:w-[595px] h-auto md:h-[819px]
               flex flex-col justify-between"
      >
        <!-- TITRE -->
        <div class="flex flex-col gap-[19px]">
          <h2 class="font-bevietnam font-extrabold text-[32px] md:text-[40px]">
            Demander un devis
          </h2>
          <p class="font-albert font-medium text-[18px] md:text-[24px]">
            Contactez un de nos consultants et tirez profit de votre entreprise dès aujourd’hui !
          </p>
        </div>

        <!-- PROGRESS -->
        <div class="w-full md:w-[646px] flex flex-col gap-[13px]">
          <div class="relative w-full h-[31px]">
            <div
              class="absolute top-[16px] left-0 w-full h-[7px] rounded-[10px]"
              :style="{ background: progressBackground }"
            ></div>

            <button
              @click="goToStep(1)"
              class="absolute top-[4px] left-[12%] md:left-[79px] w-[31px] h-[31px] rounded-full"
              :class="currentStep >= 1 ? 'bg-[#030C5B]' : 'bg-[#AAAAAA]'"
            ></button>

            <button
              @click="goToStep(2)"
              class="absolute top-[4px] left-[48%] md:left-[307px] w-[31px] h-[31px] rounded-full"
              :class="currentStep >= 2 ? 'bg-[#030C5B]' : 'bg-[#AAAAAA]'"
            ></button>

            <button
              @click="goToStep(3)"
              class="absolute top-[4px] left-[85%] md:left-[536px] w-[31px] h-[31px] rounded-full"
              :class="currentStep === 3 ? 'bg-[#030C5B]' : 'bg-[#AAAAAA]'"
            ></button>
          </div>

          <div class="flex justify-between text-[14px] md:text-[15px]">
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

        <!-- FORM -->
        <div class="h-auto md:h-[471px]">
          <!-- STEP 1 -->
          <form v-if="currentStep === 1" class="flex flex-col gap-[24px] md:gap-[31px]">
            <input v-model="form.nom" class="input" placeholder="Nom" />
            <input v-model="form.prenoms" class="input" placeholder="Prénoms" />
            <input v-model="form.email" class="input" placeholder="Adresse Email" />
            <input v-model="form.pays" class="input" placeholder="Pays" />
            <input v-model="form.ville" class="input" placeholder="Ville / quartier" />
            <button type="button" @click="nextStep" class="btn">Suivant</button>
          </form>

          <!-- STEP 2 -->
          <form v-if="currentStep === 2" class="flex flex-col gap-[24px] md:gap-[31px]">
            <select v-model="form.service" class="input">
              <option value="">Service</option>
              <option>RNI & CEM / EMF & EM Compliance</option>
              <option>QoS mobile / Mobile QoS</option>
              <option>IoT appliqué / Applied IoT</option>
              <option>Formations</option>
            </select>
            <textarea v-model="form.description" class="textarea" placeholder="Décrivez ce que vous voulez"></textarea>
            <button type="button" @click="nextStep" class="btn">Suivant</button>
          </form>

          <!-- STEP 3 -->
          <form
            v-if="currentStep === 3"
            @submit.prevent="submitForm"
            class="flex flex-col gap-[24px] md:gap-[31px]"
          >
            <input v-model="form.delai" class="input" placeholder="Délai souhaité" />
            <select v-model="form.cahier" class="input">
              <option value="">Avez-vous un cahier de charge ?</option>
              <option>Oui</option>
              <option>Non</option>
            </select>
            <button type="submit" class="btn">Envoyé</button>
          </form>
        </div>
      </div>

      <!-- RIGHT IMAGE -->
      <div class="w-full md:w-[595px] h-auto md:h-[819px] flex items-start justify-center">
        <img
          src="/src/assets/images/cbd57149c6a7935980641c0c9402c762b21ddaf0.jpg"
          alt="Contact"
          class="w-full h-auto md:w-[563px] md:h-[668px] object-cover rounded-md"
        />
      </div>
    </div>

    <!-- SUCCESS MESSAGE -->
    <transition name="slide-up">
      <div
        v-if="showSuccess"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      >
        <div class="relative bg-[#D6E6F3] rounded-[10px] px-[40px] py-[32px] text-center w-[536px] h-[509px]">

          <!-- IMAGE + TITRE -->
          <div class="flex flex-col items-center">
            <div class="mb-2 w-[336px] h-[309px]">
              <img
                src="/src/assets/images/702600f07d6b31bcbe38fc8854609a5848624572.gif"
                alt="Success"
                class="object-contain w-full h-full"
              />
            </div>

            <!-- TITRE -->
            <h3 class="font-[Albert Sans] font-bold text-[40px] leading-[30px] text-black -mt-2">
              Envois réussi !
            </h3>
          </div>

          <p
            class="absolute"
            style="
              width: 273px;
              height: 64px;
              top: 382px;
              left: 132px;
              font-family: 'Albert Sans', sans-serif;
              font-weight: 500;
              font-style: normal;
              font-size: 24px;
              line-height: 32px;
              text-align: center;
              opacity: 1;
            "
          >
            Nous vous contacterons par mail pour la suite
          </p>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';

const currentStep = ref(1);
const showSuccess = ref(false);

const form = ref({
  nom: "",
  prenoms: "",
  email: "",
  pays: "",
  ville: "",
  service: "",
  description: "",
  delai: "",
  cahier: "",
});

const goToStep = (step) => {
  currentStep.value = step;
};

const nextStep = () => {
  if (currentStep.value < 3) currentStep.value++;
};

const submitForm = () => {
  // validation simple
  if (
    !form.value.nom ||
    !form.value.prenoms ||
    !form.value.email ||
    !form.value.pays ||
    !form.value.ville ||
    !form.value.service ||
    !form.value.description ||
    !form.value.delai ||
    !form.value.cahier
  ) {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  showSuccess.value = true;

  setTimeout(() => {
    showSuccess.value = false;
    currentStep.value = 1;

    // reset form
    form.value = {
      nom: "",
      prenoms: "",
      email: "",
      pays: "",
      ville: "",
      service: "",
      description: "",
      delai: "",
      cahier: "",
    };
  }, 4000);
};

const progressBackground = computed(() => {
  if (currentStep.value === 1)
    return 'linear-gradient(90deg,#030C5B 16.83%,#AAAAAA 16.84%)';
  if (currentStep.value === 2)
    return 'linear-gradient(90deg,#030C5B 50%,#AAAAAA 50%)';
  return '#030C5B';
});
</script>

<style scoped>
.input {
  @apply w-full md:w-[548px] h-[54px] px-[20px] md:px-[30px] rounded-[5px]
         border-[2px] border-[#030C5B] bg-[#F6F7FF]
         outline-none text-[16px] md:text-[20px];
}

.textarea {
  @apply w-full md:w-[548px] h-[150px] md:h-[200px]
         px-[20px] md:px-[30px] py-[18px] rounded-[5px]
         border-[2px] border-[#030C5B] bg-[#F6F7FF]
         outline-none text-[16px] md:text-[20px] resize-none;
}

.btn {
  @apply w-[120px] md:w-[136px] h-[46px] rounded-[5px]
         bg-[#030C5B] text-white text-[18px] md:text-[22px]
         font-semibold;
}

/* ANIMATION */
.slide-up-enter-from {
  transform: translateY(100%);
  opacity: 0;
}
.slide-up-enter-to {
  transform: translateY(0);
  opacity: 1;
}
.slide-up-enter-active {
  transition: all 0.4s ease;
}
.slide-up-leave-from {
  transform: translateY(0);
  opacity: 1;
}
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
.slide-up-leave-active {
  transition: all 0.3s ease;
}
</style>
