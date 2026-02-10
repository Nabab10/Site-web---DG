<template>
  <section
    ref="section"
    class="mission-section flex flex-col lg:flex-row items-start lg:items-stretch justify-between gap-8 lg:gap-[50px] px-4 sm:px-6 lg:px-8 sm:py-12"
  >
    <!-- Image -->
    <div
      class="image-content w-full lg:w-[743px] h-[320px] sm:h-[420px] lg:h-[655px] overflow-hidden order-1"
    >
      <img
        src="/src/assets/images/A-Propos/62ca323dc4b9fdc6e0ea1cd16eb2e2b52186d381.webp"
        alt="Mission DELCOM Group"
        class="w-full h-full object-cover lg:rounded-bl-[150px]"
      />
    </div>

    <!-- Texte -->
    <div class="text-content mt-5 w-full lg:w-[467px] lg:mt-[120px] order-2">
      <h2
        class="font-['Albert_Sans'] font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[110%] tracking-[0.5px] text-[#0a1b6c] mb-6 lg:mb-[30px]"
      >
        NOTRE MISSION
      </h2>

      <p
        class="font-['Albert_Sans'] font-medium text-[18px] sm:text-[20px] lg:text-[24px] leading-[130%] tracking-[0.2px] text-[#111111]"
      >
        Aider nos clients à concevoir, mesurer, optimiser et sécuriser leurs infrastructures numériques, avec une approche rigoureuse, orientée résultats et conforme aux standards du secteur.
      </p>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

export default {
  name: "Mission",
  mounted() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.3,
      }
    );

    observer.observe(this.$refs.section);
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;700&display=swap");

/* État initial */
.mission-section .text-content {
  opacity: 0;
  transform: translateX(60px);
  transition: all 0.8s ease-out;
}

.mission-section .image-content {
  opacity: 0;
  transform: translateX(-60px);
  transition: all 0.9s ease-out;
}

/* Quand visible */
.mission-section.is-visible .text-content {
  opacity: 1;
  transform: translateX(0);
}

.mission-section.is-visible .image-content {
  opacity: 1;
  transform: translateX(0);
}

/* Variante mobile : texte depuis le bas */
@media (max-width: 1024px) {
  .mission-section .text-content {
    transform: translateY(40px);
  }

  .mission-section.is-visible .text-content {
    transform: translateY(0);
  }
}
</style>


