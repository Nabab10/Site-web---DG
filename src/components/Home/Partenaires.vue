<template>
  <section class="w-full pt-5 pb-[50px] text-center flex flex-col gap-[47px] px-4 lg:px-0">
    <h2 class="w-full lg:h-[51px] font-['Be_Vietnam_Pro'] text-[32px] lg:text-[40px] font-extrabold leading-[100%] text-center text-[#2F0000] mx-auto">
      Ils nous font déjà confiance
    </h2>

    <!-- Zone visible avec scroll infini -->
    <div class="w-full lg:h-[132px] overflow-hidden relative">
      <div class="logos-scroll-container">
        <!-- Première série de logos -->
        <div class="logos-track">
          <div
            class="logo w-[140px] lg:w-[190px] h-[100px] lg:h-[132px] flex-shrink-0 flex items-center justify-center transition-transform duration-300 ease-in-out hover:-translate-y-[6px] hover:scale-105"
            v-for="(logo, index) in logos"
            :key="`first-${index}`"
          >
            <img 
              :src="logo.src" 
              :alt="logo.alt" 
              class="max-w-full max-h-full object-contain hover:grayscale transition-all duration-300 ease-in-out"
            />
          </div>
        </div>
        <!-- Deuxième série de logos (pour l'effet infini) -->
        <div class="logos-track">
          <div
            class="logo w-[140px] lg:w-[190px] h-[100px] lg:h-[132px] flex-shrink-0 flex items-center justify-center transition-transform duration-300 ease-in-out hover:-translate-y-[6px] hover:scale-105"
            v-for="(logo, index) in logos"
            :key="`second-${index}`"
          >
            <img 
              :src="logo.src" 
              :alt="logo.alt" 
              class="max-w-full max-h-full object-contain hover:grayscale transition-all duration-300 ease-in-out"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const logos = [
  { src: '/src/assets/images/f5a803fced3adc42e5cf00cc9739795143368388.png', alt: 'Mapcom' },
  { src: '/src/assets/images/820adb56763a3ee2184346c5eb05f27a813b5c7e.png', alt: 'Barreau' },
  { src: '/src/assets/images/3a24f92a81c22982b53190d76bdc3bed951ae60d.png', alt: 'ISDCEL' },
  { src: '/src/assets/images/4fd1b530702ee754f5f10304033354a88c503a20.png', alt: 'Urphor' },
  { src: '/src/assets/images/25f10de13e520b5c326cb5109c9023fbddbf5417.png', alt: 'Urphor' },
  { src: '/src/assets/images/f5a803fced3adc42e5cf00cc9739795143368388.png', alt: 'Urphor' },
  { src: '/src/assets/images/820adb56763a3ee2184346c5eb05f27a813b5c7e.png', alt: 'Urphor' },
]
</script>

<style scoped>
.logos-scroll-container {
  display: flex;
  width: fit-content;
  animation: scroll-infinite 30s linear infinite;
}

.logos-track {
  display: flex;
  align-items: center;
  gap: 30px;
  flex-shrink: 0;
}

@media (min-width: 1024px) {
  .logos-track {
    gap: 60px;
  }
}

@keyframes scroll-infinite {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.logos-scroll-container:hover {
  animation-play-state: paused;
}
</style>
