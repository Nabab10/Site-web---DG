<template>
  <section
    ref="section"
    class="valeurs-section w-full flex flex-col items-center gap-8 sm:px-8 md:px-12  py-16 "
  >
    <!-- Titre principal -->
    <h2
      class="valeurs-title font-['Albert_Sans'] font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[110%] tracking-[0.5px] text-[#0a1b6c] text-center mb-8"
    >
      Valeurs
    </h2>

    <!-- Grille des valeurs -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full max-w-[1180px] ">
      <!-- Fiabilité -->
      <div class="valeur-card  p-6 rounded-lg shadow-sm">
        <!-- Icône -->
        <div class="mb-4 flex justify-center">
          <div class="w-16 h-16 bg-[#F2DA46] rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#030C5B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
        <h3 class="font-['Albert_Sans'] font-bold text-[20px] sm:text-[24px] text-[#0a1b6c] mb-3 text-center">
          Fiabilité
        </h3>
        <p class="font-['Albert_Sans'] font-medium text-[14px] sm:text-[16px] text-[#111111] leading-[130%] text-center">
          Sens du service
        </p>
      </div>

      <!-- Innovation -->
      <div class="valeur-card  p-6 rounded-lg shadow-sm">
        <!-- Icône -->
        <div class="mb-4 flex justify-center">
          <div class="w-16 h-16 bg-[#F2DA46] rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#030C5B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
        </div>
        <h3 class="font-['Albert_Sans'] font-bold text-[20px] sm:text-[24px] text-[#0a1b6c] mb-3 text-center">
          Innovation
        </h3>
        <p class="font-['Albert_Sans'] font-medium text-[14px] sm:text-[16px] text-[#111111] leading-[130%] text-center">
          Anticiper les tendances technologiques pour offrir des solutions modernes et efficaces.
        </p>
      </div>

      <!-- Excellence -->
      <div class="valeur-card  p-6 rounded-lg shadow-sm">
        <!-- Icône -->
        <div class="mb-4 flex justify-center">
          <div class="w-16 h-16 bg-[#F2DA46] rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#030C5B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
        </div>
        <h3 class="font-['Albert_Sans'] font-bold text-[20px] sm:text-[24px] text-[#0a1b6c] mb-3 text-center">
          Excellence
        </h3>
        <p class="font-['Albert_Sans'] font-medium text-[14px] sm:text-[16px] text-[#111111] leading-[130%] text-center">
          Fournir des services de haute qualité à chaque étape du processus.
        </p>
      </div>

      <!-- Intégrité -->
      <div class="valeur-card  p-6 rounded-lg shadow-sm">
        <!-- Icône -->
        <div class="mb-4 flex justify-center">
          <div class="w-16 h-16 bg-[#F2DA46] rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#030C5B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <h3 class="font-['Albert_Sans'] font-bold text-[20px] sm:text-[24px] text-[#0a1b6c] mb-3 text-center">
          Intégrité
        </h3>
        <p class="font-['Albert_Sans'] font-medium text-[14px] sm:text-[16px] text-[#111111] leading-[130%] text-center">
          Agir avec transparence et responsabilité envers les clients et partenaires.
        </p>
      </div>

      <!-- Proximité -->
      <div class="valeur-card  p-6 rounded-lg shadow-sm">
        <!-- Icône -->
        <div class="mb-4 flex justify-center">
          <div class="w-16 h-16 bg-[#F2DA46] rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#030C5B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
        <h3 class="font-['Albert_Sans'] font-bold text-[20px] sm:text-[24px] text-[#0a1b6c] mb-3 text-center">
          Proximité
        </h3>
        <p class="font-['Albert_Sans'] font-medium text-[14px] sm:text-[16px] text-[#111111] leading-[130%] text-center">
          Développer des relations solides et durables avec les clients pour mieux comprendre et répondre à leurs besoins.
        </p>
      </div>

      <!-- Engagement social -->
      <div class="valeur-card  p-6 rounded-lg shadow-sm">
        <!-- Icône -->
        <div class="mb-4 flex justify-center">
          <div class="w-16 h-16 bg-[#F2DA46] rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#030C5B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <h3 class="font-['Albert_Sans'] font-bold text-[20px] sm:text-[24px] text-[#0a1b6c] mb-3 text-center">
          Engagement social
        </h3>
        <p class="font-['Albert_Sans'] font-medium text-[14px] sm:text-[16px] text-[#111111] leading-[130%] text-center">
          Contribuer au développement socio-économique du Bénin à travers l'amélioration des compétences locales.
        </p>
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
@import url("https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;700&display=swap");

/* États initiaux */
.valeurs-title {
  opacity: 0;
  transform: translateY(-40px);
  transition: all 0.8s ease-out;
}

.valeur-card {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.7s ease-out;
}

/* Visible */
.valeurs-section.is-visible .valeurs-title,
.valeurs-section.is-visible .valeur-card {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger animation pour les cartes */
.valeurs-section.is-visible .valeur-card:nth-child(2) {
  transition-delay: 0.1s;
}
.valeurs-section.is-visible .valeur-card:nth-child(3) {
  transition-delay: 0.2s;
}
.valeurs-section.is-visible .valeur-card:nth-child(4) {
  transition-delay: 0.3s;
}
.valeurs-section.is-visible .valeur-card:nth-child(5) {
  transition-delay: 0.4s;
}
.valeurs-section.is-visible .valeur-card:nth-child(6) {
  transition-delay: 0.5s;
}
</style>

