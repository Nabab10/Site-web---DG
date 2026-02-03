<template>
  <section
    ref="sectionRef"
    class="w-full relative overflow-hidden bg-site py-12 px-4 md:px-12 lg:px-48 xl:px-[180px]"
  >
    <!-- Background image -->
    <img
      :src="bgImg"
      alt="background"
      class="absolute inset-0 w-full h-full object-cover opacity-20"
    />

    <!-- Conteneur principal -->
    <div class="w-full h-full flex flex-col lg:flex-row justify-start items-start gap-4 lg:gap-[70px] relative z-10">

      <!-- LEFT (boutons) -->
      <div
        class="w-full lg:w-[619px] h-auto lg:h-[394px] flex flex-col gap-4 lg:gap-6"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 transition-all duration-700 ease-out'"
      >
        <!-- Bouton Problèmes fréquents -->
        <button
          @click="activeTab = 'problemes'"
          class="group w-full lg:w-[619px] h-[55px] lg:h-[65px] flex items-center gap-[22px] px-4 lg:px-[66px] py-3 lg:py-[20px] border-2 border-[#030C5B] rounded-[50px] text-base lg:text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B] transition-all duration-300"
          :class="{ 'bg-gradient-to-l from-[#0619C1] to-[#030C5B] text-white': activeTab === 'problemes' }"
        >
          <span class="text-xl lg:text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Les problèmes fréquents</span>
        </button>

        <!-- Bouton Prestations -->
        <button
          @click="activeTab = 'prestations'"
          class="group w-full lg:w-[619px] h-[55px] lg:h-[65px] flex items-center gap-[22px] px-4 lg:px-[66px] py-3 lg:py-[20px] border-2 border-[#030C5B] rounded-[50px] text-base lg:text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B] transition-all duration-300"
          :class="{ 'bg-gradient-to-l from-[#0619C1] to-[#030C5B] text-white': activeTab === 'prestations' }"
        >
          <span class="text-xl lg:text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Nos prestations</span>
        </button>

        <!-- Bouton Méthodologie -->
        <button
          @click="activeTab = 'methodologie'"
          class="group w-full lg:w-[619px] h-[55px] lg:h-[65px] flex items-center gap-[22px] px-4 lg:px-[66px] py-3 lg:py-[20px] border-2 border-[#030C5B] rounded-[50px] text-base lg:text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B] transition-all duration-300"
          :class="{ 'bg-gradient-to-l from-[#0619C1] to-[#030C5B] text-white': activeTab === 'methodologie' }"
        >
          <span class="text-xl lg:text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Notre méthodologie</span>
        </button>

        <!-- Bouton Livrables -->
        <button
          @click="activeTab = 'livrables'"
          class="group w-full lg:w-[619px] h-[55px] lg:h-[65px] flex items-center gap-[22px] px-4 lg:px-[66px] py-3 lg:py-[20px] border-2 border-[#030C5B] rounded-[50px] text-base lg:text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B] transition-all duration-300"
          :class="{ 'bg-gradient-to-l from-[#0619C1] to-[#030C5B] text-white': activeTab === 'livrables' }"
        >
          <span class="text-xl lg:text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Livrables</span>
        </button>
      </div>

      <!-- RIGHT (contenu dynamique) -->
      <div
        class="w-full lg:w-[391px] h-auto lg:h-[330px] flex items-end"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 transition-all duration-700 ease-out'"
      >
        <ul class="list-disc pl-4 lg:pl-0 text-lg lg:text-[25px] leading-tight lg:leading-[100%] tracking-[0%] text-[#000000] mt-auto" style="font-weight: 400">
          <li
            v-for="(item, index) in contents[activeTab]"
            :key="activeTab + '-' + index"
            class="mb-4 lg:mb-[30px] leading-[140%] transition-all duration-300 fade-list"
            :style="{ animationDelay: `${0.15 + index * 0.08}s` }"
            v-html="item"
          ></li>
        </ul>
      </div>

      <!-- Bouton Demandez un devis (mobile/tablette - CENTRÉ) -->
      <div class="w-full lg:hidden flex justify-center mt-6">
        <button class="flex items-center justify-center gap-2 rounded-[50px] bg-[#f1d93a] cursor-pointer transition-all duration-300 overflow-hidden border-none w-[180px] h-[35px] hover:w-[190px] group">
          <span class="font-sans font-normal text-[#2a2a2a] text-xs transition-colors duration-300 group-hover:text-[#030C5B]">
            Demandez un devis
          </span>
          <img
            :src="arrowImg"
            alt="Arrow"
            class="w-3 h-3 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
          />
        </button>
      </div>
    </div>

    <!-- Bouton Demandez un devis (PC - FIXE EN BAS À GAUCHE) -->
    <div class="hidden lg:block">
      <router-link to="/demander-devis" class="flex items-center justify-center gap-[10px] rounded-[50px] bg-[#f1d93a] cursor-pointer transition-all duration-300 overflow-hidden border-none w-[200px] h-[38px] hover:w-[220px] absolute bottom-10 left-4 lg:left-[180px] group animate-pulse-slow">
        <span class="font-sans font-normal text-[#2a2a2a] text-[14px] transition-colors duration-300 group-hover:text-[#030C5B]">
          Demandez un devis
        </span>
        <img
          :src="arrowImg"
          alt="Arrow"
          class="w-[12px] h-[12px] opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
        />
      </router-link>
    </div>
  </section>
</template>

<script>
import bgImg from "@/assets/images/f92fdd9f1600732c6b4c9455a93ff9756a455544.jpg";
import arrowImg from "@/assets/images/maki_arrow.png";

export default {
  name: "Liste",
  data() {
    return {
      activeTab: "problemes",
      isVisible: false,
      bgImg,      // <-- IMPORTANT
      arrowImg,   // <-- IMPORTANT
      contents: {
        problemes: [
          "Interférences radio",
          "Dépassements de seuils réglementaires",
          "Exposition du public ou des travailleurs",
          "Non-conformité réglementaire"
        ],
        prestations: [
          "Mesures HF sur sites radio (périmètres, points critiques)",
          "Mesures BF (environnements spécifiques)",
          "Dossiers de conformité, rapports, recommandations",
          "Appui aux inspections et visites techniques"
        ],
        methodologie: [
          "Cadrage (objectifs, normes, plan de mesure)",
          "Campagne de mesure (protocoles, traçabilité)",
          "Analyse & interprétation",
          "Rapport + recommandations",
          "Restitution & suivi"
        ],
        livrables: [
          "Rapport détaillé",
          "Tableau de résultats & points d'attention",
          "Cartographies / schémas (selon cas)",
          "Recommandations de mitigation"
        ]
      }
    };
  },
  mounted() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible = true;
            observer.unobserve(this.$refs.sectionRef);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(this.$refs.sectionRef);
  }
};
</script>

<style>
/* Animation pour les éléments de liste */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Définition d’un délai d’apparition pour chaque item */
.fade-list {
  animation: fadeInUp 0.35s ease forwards;
}

/* pulse très léger sur le bouton devis */
@keyframes pulseSlow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}
.animate-pulse-slow {
  animation: pulseSlow 3.5s ease-in-out infinite;
}
</style>
