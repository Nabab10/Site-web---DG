<template>
  <section
    ref="section"
    class="horizon-section w-full flex flex-col lg:flex-row bg-white"
  >
    <!-- Contenu textuel -->
    <div
      class="horizon-text w-full lg:w-1/2 order-1 lg:order-2 flex flex-col justify-center px-4 sm:px-8 lg:px-[80px] py-8 lg:py-0"
    >
      <h1
        class="text-[#0a1a62] font-['Be_Vietnam_Pro'] font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[2.3] mb-5 lg:mb-[20px]"
      >
        Notre approche
      </h1>

      <ul
        class="list-disc pl-6 lg:pl-[30px] text-black font-['Be_Vietnam_Pro'] font-normal text-[18px] sm:text-[20px] lg:text-[24px] leading-[1.4] space-y-3 lg:space-y-4 lg:w-[450px]"
      >
        <li>
          <strong>Terrain + analyse :</strong> collecte rigoureuse et exploitation des données.
        </li>
        <li>
          <strong>Méthodologie :</strong> processus, checklists qualité, livrables structurés.
        </li>
        <li>
          <strong>Indépendance :</strong> recommandations basées sur les faits et les standards.
        </li>
        <li>
          <strong>Transfert de compétences :</strong> formation et montée en compétence des équipes.
        </li>
      </ul>
    </div>

    <!-- Image -->
    <div class="horizon-image w-full lg:w-1/2 order-2 lg:order-1 overflow-hidden">
      <img
        src="/src/assets/images/A-Propos/62ca323dc4b9fdc6e0ea1cd16eb2e2b52186d381.webp"
        alt="Horizon 2030 - DELCOM GROUP"
        class="w-full h-auto lg:w-[743px] lg:h-[655px] object-cover lg:rounded-br-[150px]"
      />
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

export default {
  name: "Horizon",
  mounted() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(this.$refs.section);
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap");

/* État initial */
.horizon-text {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

.horizon-image {
  opacity: 0;
  transform: translateX(-60px);
  transition: opacity 0.9s ease-out, transform 0.9s ease-out;
}

/* Visible */
.horizon-section.is-visible .horizon-text,
.horizon-section.is-visible .horizon-image {
  opacity: 1;
  transform: translate(0);
}

/* Mobile : tout depuis le bas */
@media (max-width: 1023px) {
  .horizon-image {
    transform: translateY(40px);
  }
}

/* Bonus stagger */
.horizon-text h1 {
  transition-delay: 0.1s;
}
.horizon-text ul {
  transition-delay: 0.25s;
}
</style>
