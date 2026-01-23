<template>
  <section class="relative w-full min-h-[582px] lg:h-[582px] py-[43px] px-4 lg:px-8 overflow-hidden flex items-center justify-center">
    <!-- Background -->
    <div 
      class="absolute inset-0 bg-cover bg-center z-0"
      :style="{ backgroundImage: 'url(/src/assets/images/57232124f1c091b139e0e94a3b656b79e77d7a60.gif)' }"
    ></div>
    
    <!-- Overlay -->
    <div class="absolute inset-0 bg-[#030C5B] opacity-55 z-[1]"></div>

    <!-- Content -->
    <div class="relative z-[2] w-full h-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-[10px] lg:gap-[10px]">
      <!-- Left section -->
      <div class="h-auto lg:h-[420px] pt-0 lg:pt-[90px] pb-0 lg:pb-[90px] flex justify-start">
        <div class="w-full lg:max-w-[516.5px] h-auto lg:h-[240px] flex flex-col gap-3 text-white">
          <h2 class="font-['Be_Vietnam_Pro'] font-bold text-[32px] lg:text-[40px] leading-[120%] m-0">
            Découvrez nos<br />
            Références
          </h2>

          <p class="font-['Inter'] font-normal text-[18px] lg:text-[20px] leading-[160%] m-0 text-center lg:text-left">
            Des missions réalisées, des résultats mesurables (36<br />
            références documentées)
          </p>

          <p class="font-['Inter'] font-normal text-[18px] lg:text-[20px] leading-[160%] m-0 text-center lg:text-left">
            Des missions réalisées, des résultats mesurables (36<br />
            références documentées)
          </p>
        </div>
      </div>

      <!-- Right section -->
      <div class="w-full lg:max-w-[553.5px] h-auto lg:h-[496px] flex flex-col gap-5 items-center justify-center px-5 lg:px-0">
        <div 
          v-for="n in 6" 
          :key="n"
          class="ref-card group w-full lg:max-w-[553.5px] h-[60px] lg:h-[66px] bg-white/40 hover:bg-white rounded-[15px] px-[10px] lg:px-8 lg:py-[11px] py-[11px] flex items-center justify-start lg:justify-center gap-5 lg:gap-[30px] transition-colors duration-300 cursor-pointer"
        >
          <span class="w-11 h-11 flex items-center justify-center">
            <img 
              src="/src/assets/images/no-missile_17491387 1.png"
              class="ref-icon w-11 h-11 object-cover"
            />
          </span>
          <span class="ref-text w-auto lg:w-[111px] h-[30px] font-['Be_Vietnam_Pro'] font-bold text-[20px] lg:text-[24px] leading-[100%] text-white group-hover:text-[#030C5B] flex items-center justify-center transition-colors duration-300">
            RNI/CEM
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Reference",
};
</script>

<style scoped>
.ref-card:hover .ref-icon {
  content: url("/src/assets/images/no-missile_17491387 1 (1).png");
}
</style>
