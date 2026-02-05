<template>
  <section class="w-full bg-white py-12 sm:py-20">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
      <!-- Mobile: Text first, Image second -->
      <div class="lg:hidden flex flex-col items-center gap-8">
        <!-- Text -->
        <div class="w-full text-center">
          <p class="text-lg sm:text-xl text-black mb-3 sm:mb-5 font-bold">
            Certification 1
          </p>

          <a href="https://www.arcep.bj" target="_blank" class="no-underline">
            <h2
              class="text-[24px] sm:text-[28px] leading-tight text-[#1f5fa9]"
              style="font-family: 'Poppins', sans-serif;"
            >
              ARCEP BENIN 2022-2027
            </h2>
          </a>
        </div>

        <!-- Image -->
        <div class="w-full flex justify-center">
          <div class="overflow-hidden rounded">
            <img
              src="@/assets/images/Certification/Cert1.png"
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
          <p class="text-xl text-black mb-5 font-bold">
            Certification 1
          </p>

          <a href="https://www.arcep.bj" target="_blank" class="no-underline">
            <h2
              class="text-[28px] sm:text-[32px] lg:text-[35px] leading-tight text-[#1f5fa9]"
              style="font-family: 'Poppins', sans-serif;"
            >
              ARCEP BENIN 2022-2027
            </h2>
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
