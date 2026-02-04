<template>
  <section
    ref="section"
    class="about-section flex flex-col lg:flex-row items-start lg:items-stretch justify-between gap-8 lg:gap-[50px] px-4 sm:px-6 lg:px-8 sm:py-12"
  >
    <!-- Texte -->
    <div class="text-content mt-5 w-full lg:w-[467px] lg:mt-[120px] order-1">
      <h2
        class="font-['Albert_Sans'] font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[110%] tracking-[0.5px] text-[#0a1b6c] mb-6 lg:mb-[30px]"
      >
        QUI SOMMES NOUS ?
      </h2>

      <p
        class="font-['Albert_Sans'] font-medium text-[18px] sm:text-[20px] lg:text-[24px] leading-[130%] tracking-[0.2px] text-[#111111] mb-6 lg:mb-[35px]"
      >
        Cabinet d’expertise télécom et centre de formation agréé. Nous accompagnons les institutions,
        opérateurs et entreprises avec une approche terrain et des livrables exploitables.
      </p>

      <p
        class="font-['Albert_Sans'] font-medium text-[18px] sm:text-[20px] lg:text-[24px] leading-[130%] tracking-[0.2px] text-[#111111]"
      >
        Depuis 2020, <strong>DELCOM Group</strong> s’active dans le domaine des mesures des rayonnements
        non ionisants. Plus qu’un prestataire de service, nous nous attachons à tisser une relation de
        confiance avec nos clients.
      </p>
    </div>

    <!-- Image -->
    <div
      class="image-content w-full lg:w-[743px] h-[320px] sm:h-[420px] lg:h-[655px] overflow-hidden order-2"
    >
      <img
        src="/src/assets/images/62ca323dc4b9fdc6e0ea1cd16eb2e2b52186d381.jpg"
        alt="Équipe DELCOM Group"
        class="w-full h-full object-cover lg:rounded-bl-[150px]"
      />
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

export default {
  name: "About",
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
.about-section .text-content {
  opacity: 0;
  transform: translateX(-60px);
  transition: all 0.8s ease-out;
}

.about-section .image-content {
  opacity: 0;
  transform: translateX(60px);
  transition: all 0.9s ease-out;
}

/* Quand visible */
.about-section.is-visible .text-content {
  opacity: 1;
  transform: translateX(0);
}

.about-section.is-visible .image-content {
  opacity: 1;
  transform: translateX(0);
}

/* Variante mobile : texte depuis le bas */
@media (max-width: 1024px) {
  .about-section .text-content {
    transform: translateY(40px);
  }

  .about-section.is-visible .text-content {
    transform: translateY(0);
  }
}
</style>
