<template>
  <section
    ref="section"
    class="org-section flex flex-col items-center gap-5 px-4 sm:px-8 md:px-12 lg:px-[130px] py-16"
  >
    <!-- Titre principal -->
    <div class="org-main-title w-[376px] h-[61px] flex items-center justify-center px-6 py-4 bg-gradient-to-r from-[#F40522] to-[#B90423] rounded-[6px] text-white font-bold text-[32px] leading-[120%]">
      Notre Organisation
    </div>

    <!-- Direction -->
    <h2 class="org-subtitle w-full max-w-[1180px] font-bold text-[32px] text-[#0748b9] text-center relative after:block after:content-[''] after:w-[130px] after:h-[6px] after:mx-auto after:mt-2 after:bg-[#FFB700] after:rounded-[12px] transition-all duration-300">
      Direction Générale 
    </h2>

    <!-- Cartes Direction -->
    <div class="flex flex-col items-center gap-[31px] w-full">
      <div class="org-card w-[378px] h-[468px] rounded-[4px] overflow-hidden">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" class="w-full h-[calc(100%-117px)] object-cover" />
        <div class="w-full h-[117px] flex flex-col justify-center gap-2.5 px-10 py-3.5 bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] items-center">
          <div class="text-white font-semibold text-[24px]">M. John TUDO</div>
          <div class="w-[270px] h-[1px] bg-white"></div>
          <div class="text-[#FFB700] font-bold text-[32px]">DG</div>
        </div>
      </div>

      <div class="org-card w-[350px] h-[407px] rounded-[4px] overflow-hidden">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" class="w-full h-[calc(100%-117px)] object-cover" />
        <div class="w-full h-[117px] flex flex-col justify-center gap-2.5 px-10 py-3.5 bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] items-center">
          <div class="text-white font-semibold text-[24px]">M. John TUDO</div>
          <div class="w-[270px] h-[1px] bg-white"></div>
          <div class="text-[#FFB700] font-bold text-[32px]">DAF</div>
        </div>
      </div>
    </div>

    <hr class="w-full max-w-[1180px] h-[1px] bg-[#0C59C1] border-none my-4" />

    <!-- Direction Opérationnelle -->
    <h2 class="org-subtitle w-full max-w-[1180px] font-bold text-[32px] text-[#0748b9] text-center relative after:block after:content-[''] after:w-[130px] after:h-[6px] after:mx-auto after:mt-2 after:bg-[#FFB700] after:rounded-[12px]">
      Direction Opérationnelle
    </h2>

    <!-- Cartes Opérations -->
    <div class="flex flex-col items-center gap-[31px] w-full lg:flex-row lg:flex-wrap lg:justify-center lg:w-[976px]">
      <div
        v-for="(role, index) in ['DMC', 'DT', 'DFR']"
        :key="role"
        class="org-card w-[298px] h-[457px] rounded-[4px] overflow-hidden"
        :style="{ transitionDelay: `${index * 0.15}s` }"
      >
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" class="w-full h-[calc(100%-166px)] object-cover" />
        <div class="w-full h-[166px] flex flex-col justify-center gap-2.5 bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] items-center">
          <div class="text-white font-semibold text-[24px]">M. John TUDO</div>
          <div class="w-[219px] h-[1px] bg-white"></div>
          <div class="text-[#FFB700] font-bold text-[32px]">{{ role }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";

const section = ref(null);

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(section.value);
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&display=swap");

/* États initiaux */
.org-main-title {
  opacity: 0;
  transform: translateY(-40px);
  transition: all 0.8s ease-out;
}

.org-subtitle {
  opacity: 0;
  transform: scale(0.95);
  transition: all 0.6s ease-out;
}

.org-card {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.7s ease-out;
}

/* Visible */
.org-section.is-visible .org-main-title,
.org-section.is-visible .org-subtitle,
.org-section.is-visible .org-card {
  opacity: 1;
  transform: translateY(0) scale(1);
}
</style>
