<template>
  <section class="w-full bg-[#e5e8e9] py-24 rounded-[40px]">
    <div
      class="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-16"
    >
      <!-- Text -->
      <div class="w-full lg:w-1/2 text-center lg:text-left">
        <!-- <p class="text-xl text-black mb-6 font-bold">
          Certification 2
        </p> -->

        <h2
          class="text-[28px] sm:text-[40px] lg:text-[35px] leading-tight  text-[#1f5fa9]" style="font-family: 'Poppins', sans-serif;"
        >
          MINISTERE DU TRAVAIL ET DE LA FONCTION PUBLIQUE<br />
        </h2>
      </div>

      <!-- Carousel -->
      <div class="w-full lg:w-1/2 overflow-hidden">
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
                alt="NCA Electrical License"
                class="w-[420px]
                       shadow-[0_12px_30px_rgba(0,0,0,0.15)]
                       transition-transform duration-500 ease-out
                       hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Cert2",
  data() {
    return {
      currentIndex: 0,
      images: [
        new URL("@/assets/images/Certification/Cert1-1.png", import.meta.url).href,
        new URL("@/assets/images/Certification/Cert2-1.PNG", import.meta.url).href,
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
