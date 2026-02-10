<template>
  <section class="w-full bg-white py-12 sm:py-20">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
      <!-- Mobile: Text first, Image second -->
      <div class="lg:hidden flex flex-col items-center gap-8">
        <!-- Text -->
        <div class="w-full text-center">
          <!-- <p class="text-lg sm:text-xl text-black mb-3 sm:mb-5 font-bold">
            Certification 1
          </p> -->

          <a
            href="https://www.arcep.bj"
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
              ARCEP BENIN 2022-2027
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

        <!-- Image -->
        <div class="w-full flex justify-center">
          <div class="overflow-hidden rounded">
            <img
              src="@/assets/images/Certification/Cert1.webp"
              alt="NCA License Building 2023-2024"
              class="w-[90%] sm:w-[92%] h-auto shadow-[0_12px_30px_rgba(0,0,0,0.15)]
                     transition-transform duration-500 ease-out
                     hover:scale-105"
            />
          </div>
        </div>
      </div>

      <!-- Desktop: Image first, Text second -->
      <div class="hidden lg:flex flex-row items-center justify-between gap-12 sm:gap-16">
        <!-- Image -->
        <div class="w-full lg:w-1/2 flex justify-center">
          <div class="overflow-hidden rounded">
            <img
              src="@/assets/images/Certification/Cert1.png"
              alt="NCA License Building 2023-2024"
              class="w-[92%] h-auto shadow-[0_12px_30px_rgba(0,0,0,0.15)]
                     transition-transform duration-500 ease-out
                     hover:scale-105"
            />
          </div>
        </div>

        <!-- Text -->
        <div class="w-full lg:w-1/2 text-center lg:text-left">
          <!-- <p class="text-xl text-black mb-5 font-bold">
            Certification 1
          </p> -->

          <a
            href="https://www.arcep.bj"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center lg:justify-start gap-3 rounded-xl border border-[#F2DA46]/70 bg-[#F2DA46]/15 px-4 py-3 no-underline
                   hover:bg-[#F2DA46]/25 hover:border-[#F2DA46] transition
                   focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2DA46] focus-visible:ring-offset-2"
          >
            <h2
              class="text-[28px] sm:text-[32px] lg:text-[35px] leading-tight text-[#1f5fa9] hover:text-[#0C59C1] transition"
              style="font-family: 'Poppins', sans-serif;"
            >
              ARCEP BENIN 2022-2027
            </h2>

            <svg
              class="w-6 h-6 text-[#1f5fa9]"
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
    </div>
  </section>
</template>

<script>
export default {
  name: "Cert1",
};
</script>

<style scoped>
/* Style pour le lien sans soulignement */
.no-underline {
  text-decoration: none;
}
</style>
