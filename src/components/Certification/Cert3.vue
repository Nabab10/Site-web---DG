<template>
  <section class="w-full bg-white py-20">
    <div
      class="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-16"
    >
      <!-- Carousel Images -->
      <div class="w-full lg:w-1/2 flex justify-center overflow-hidden">
        <div
          class="flex transition-transform duration-700 ease-in-out"
          :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
        >
          <div
            v-for="(img, index) in images"
            :key="index"
            class="min-w-full flex justify-center"
          >
            <div class="overflow-hidden rounded">
              <img
                :src="img"
                alt="Certification ARCEP"
                class="w-[92%] h-auto
                       shadow-[0_12px_30px_rgba(0,0,0,0.15)]
                       transition-transform duration-500 ease-out
                       hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Text -->
      <div class="w-full lg:w-1/2 text-center lg:text-left">
        <!-- <p class="text-xl text-black mb-5 font-bold">
          Certification 3
        </p> -->

        <a
            href="https://www.travail.gouv.bj/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-3 rounded-xl border border-[#F2DA46]/70 bg-[#F2DA46]/15 px-4 py-3 no-underline
                   hover:bg-[#F2DA46]/25 hover:border-[#F2DA46] transition
                   focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2DA46] focus-visible:ring-offset-2"
          >
            <h2
              class="text-[24px] sm:text-[28px] leading-tight text-[#1f5fa9] hover:text-[#0C59C1] transition"
              style="font-family: 'Poppins', sans-serif;"
            >
              CERTIFICAT PORTANT HABILITATION DES CENTRES ET CABINETS DE FORMATION PROFESSIONNELLE CONTINUE 
            </h2>

            <svg
              class="w-5 h-5 text-[#1f5fa9]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13.5 10.5L21 3m0 0h-6m6 0v6M10.5 3h-3A4.5 4.5 0 003 7.5v9A4.5 4.5 0 007.5 21h9A4.5 4.5 0 0021 16.5v-3"
              />
            </svg>
          </a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Cert1",
  data() {
    return {
      currentIndex: 0,
      images: [
        new URL("@/assets/images/Certification/Cert3-1.webp", import.meta.url).href,
        new URL("@/assets/images/Certification/Cert3-2 (2).webp", import.meta.url).href,
      ],
      interval: null,
    };
  },
  mounted() {
    this.startCarousel();
  },
  beforeUnmount() {
    clearInterval(this.interval);
  },
  methods: {
    startCarousel() {
      this.interval = setInterval(() => {
        this.currentIndex =
          (this.currentIndex + 1) % this.images.length;
      }, 3000);
    },
  },
};
</script>
