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
          <h1 class="hero-title text-[32px] sm:text-[40px] md:text-[48px] lg:text-[55px] leading-[38px] sm:leading-[48px] md:leading-[55px] lg:leading-[60px] font-langar font-normal text-white opacity-100">
             Rayonnements non ionisants (RNI HF/BF) / EMF Compliance (HF/LF)
          </h1>
          <p class="breadcrumb text-lg sm:text-xl md:text-2xl text-white opacity-90">
            Home / Expertise 1
          </p>
        </div>
      </div>
    </div>
    <!-- BADGE -->
    <!-- <div class="badge">
      <span class="badge-text">Agréé ARCEP • Agréé MTFP</span>
    </div> -->
  </section>
</template>

<script setup>
import Header from '@/components/Header.vue';
import heroBg from '@/assets/images/5601c8cc985831201c96d1597af9a4f8c68edaa2.jpg'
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

.hero-title {
  animation: fadeIn 0.5s ease-out;
  animation-fill-mode: both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* BADGE */
.badge {
  position: relative;
  width: 100%;
  max-width: 1440px;
  height: 111px;
  margin: 0 auto;
  padding: 30px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('/src/assets/images/5601c8cc985831201c96d1597af9a4f8c68edaa2.jpg');
  background-size: cover;
  background-position: center;
  border-bottom-left-radius: 50px;
  border-bottom-right-radius: 50px;
  overflow: hidden;
}

.badge::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: rgba(3, 12, 91, 0.76);
  mix-blend-mode: multiply;
  z-index: 0;
}

.badge-text {
  position: relative;
  z-index: 1;
  color: #fff;
  font-family: "Be Vietnam Pro", sans-serif;
  font-weight: 700;
  font-size: 40px;
  line-height: 100%;
  letter-spacing: 0;
  text-transform: capitalize;
}

@media (max-width: 1023px) {
  .badge-text {
    font-size: 24px;
  }
}
</style>







