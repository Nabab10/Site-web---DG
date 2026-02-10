<template>
  <section class="relative flex justify-center items-start overflow-hidden bg-site">
    <div class="relative w-full h-[280px] lg:h-[480px] overflow-hidden">
      <!-- Image de fond -->
      <img :src="heroBg" alt="À propos - fond" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-black/50"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-[rgba(3,12,91,0.3)] to-[rgba(5,19,145,0.4)]"></div>

      <!-- Navigation -->
      <div class="absolute top-0 left-0 right-0 z-20 flex justify-center pt-0 lg:pt-[30px] px-0 lg:px-[30px]">
        <Header />
      </div>

      <!-- Contenu texte overlay -->
      <div class="absolute inset-0 z-10 flex flex-col items-center justify-end pb-8 md:pb-12 lg:pb-20 px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col items-center text-center w-full max-w-full md:max-w-[90%] lg:max-w-[1230px] mx-auto space-y-3 md:space-y-4">
          
          <!-- TITRE AVEC ANIMATION D'ECRITURE -->
          <h1 class="hero-title text-[32px] sm:text-[40px] md:text-[48px] lg:text-[55px] leading-[38px] sm:leading-[48px] md:leading-[55px] lg:leading-[60px] font-langar font-normal text-white opacity-100">
            {{ typedText }}
          </h1>

          <p class="breadcrumb text-lg sm:text-xl md:text-2xl text-white opacity-90 fade-in">
            Accueil / (RNI HF/BF) / EMF Compliance (HF/LF)
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import Header from '@/components/Header.vue';
import heroBg from '@/assets/images/Expertise/5601c8cc985831201c96d1597af9a4f8c68edaa2.webp';

const fullText = "Rayonnements non ionisants (RNI HF/BF) / EMF Compliance (HF/LF)";
const typedText = ref("");

onMounted(() => {
  let i = 0;
  const speed = 45; // vitesse d'écriture (ms)

  const typing = () => {
    if (i < fullText.length) {
      typedText.value += fullText[i];
      i++;
      setTimeout(typing, speed);
    }
  };

  typing();
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Langar&display=swap');

.font-langar {
  font-family: 'Langar', cursive;
  font-weight: 400;
  font-style: normal;
}

.bg-site {
  background-color: #F6F7FF;
  opacity: 1;
}

/* Fade-in pour le breadcrumb */
.fade-in {
  opacity: 0;
  animation: fadeIn 0.8s ease-out forwards;
  animation-delay: 0.6s;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
