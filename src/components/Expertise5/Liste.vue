<template>
  <!-- Section 2: Projets IoT -->
  <section
    ref="sectionRef2"
    class="w-full relative overflow-hidden bg-site"
    :class="{ 'py-12 px-4 md:px-12 lg:px-48 xl:px-[180px]': true }"
  >
    <img
      :src="bgImg2"
      alt="background"
      class="absolute inset-0 w-full h-full object-cover opacity-20"
    />

    <div class="w-full h-full flex flex-col lg:flex-row justify-start items-start gap-4 lg:gap-[70px] relative z-10">
      <!-- LEFT (boutons) -->
      <div
        :class="[
          'w-full lg:w-[619px] h-auto lg:h-[394px] flex flex-col gap-4 lg:gap-6',
          isVisible2 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 transition-all duration-700 ease-out'
        ]"
      >
        <button
          @click="activeTab2 = 'offre'"
          class="group w-full lg:w-[619px] h-[55px] lg:h-[65px] flex items-center gap-[22px] px-4 lg:px-[66px] py-3 lg:py-[20px] border-2 border-[#030C5B] rounded-[50px] text-base lg:text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B] transition-all duration-300"
          :class="{ 'bg-gradient-to-l from-[#0619C1] to-[#030C5B] text-white': activeTab2 === 'offre' }"
        >
          <span class="text-xl lg:text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Offre</span>
        </button>

        <button
          @click="activeTab2 = 'urgence'"
          class="group w-full lg:w-[619px] h-[55px] lg:h-[65px] flex items-center gap-[22px] px-4 lg:px-[66px] py-3 lg:py-[20px] border-2 border-[#030C5B] rounded-[50px] text-base lg:text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B] transition-all duration-300"
          :class="{ 'bg-gradient-to-l from-[#0619C1] to-[#030C5B] text-white': activeTab2 === 'urgence' }"
        >
          <span class="text-xl lg:text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Cas d'usage</span>
        </button>

        <button
          @click="activeTab2 = 'livrables'"
          class="group w-full lg:w-[619px] h-[55px] lg:h-[65px] flex items-center gap-[22px] px-4 lg:px-[66px] py-3 lg:py-[20px] border-2 border-[#030C5B] rounded-[50px] text-base lg:text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B] transition-all duration-300"
          :class="{ 'bg-gradient-to-l from-[#0619C1] to-[#030C5B] text-white': activeTab2 === 'livrables' }"
        >
          <span class="text-xl lg:text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Livrables</span>
        </button>
      </div>

      <!-- RIGHT (contenu dynamique) -->
      <div
        :class="[
          'w-full lg:w-[341px] h-auto lg:h-[330px] flex items-end',
          isVisible2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 transition-all duration-700 ease-out'
        ]"
      >
        <ul
          class="list-disc pl-4 lg:pl-0 text-lg lg:text-[25px] leading-tight lg:leading-[100%] tracking-[0%] text-[#000000] mt-auto"
          style="font-weight: 400"
        >
          <li
            v-for="(item, index) in contents2[activeTab2]"
            :key="activeTab2 + '-' + index"
            class="mb-4 lg:mb-[10px] leading-[140%] fade-list"
            :style="{ animationDelay: `${0.05 + index * 0.05}s` }"
            v-html="item"
          ></li>
        </ul>
      </div>

      <!-- Bouton Demandez un devis (mobile) -->
      <div class="w-full lg:hidden flex justify-center mt-6 order-3">
        <button class="flex justify-center items-center gap-2 lg:gap-[10px] rounded-[50px] bg-[#f1d93a] cursor-pointer transition-all duration-300 overflow-hidden border-none w-[180px] h-[35px] hover:w-[190px] group">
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

    <!-- Bouton Demandez un devis (PC) -->
    <div class="hidden lg:block absolute bottom-10 left-[180px]">
      <router-link to="/demander-devis" class="flex justify-center items-center gap-[10px] rounded-[50px] bg-[#f1d93a] cursor-pointer transition-all duration-300 overflow-hidden border-none w-[200px] h-[38px] hover:w-[220px] group animate-pulse-slow">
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
import bgImg2 from "@/assets/images/b28defaa0793ab61b1759b3dc576b333df5e305f.png";
import arrowImg from "@/assets/images/maki_arrow.png";

export default {
  name: "ServicesIoT",
  data() {
    return {
      activeTab2: "offre",
      isVisible2: false,
      bgImg2,
      arrowImg,
      contents2: {
        offre: [
          "<span class='font-bold'>Étude & design</span>: Cas d'usage, architecture, sécurité de base.",
          "<span class='font-bold'>Déploiement</span>: Capteurs, réseau, installation, mise en service.",
          "<span class='font-bold'>Exploitation (MCO)</span>: Supervision, maintenance, évolutions, SLA."
        ],
        urgence: [
          "<span class='font-bold'>Industrie</span>",
          "<span class='font-bold'>Agriculture</span>",
          "<span class='font-bold'>Énergie</span>",
          "<span class='font-bold'>Bâtiments</span>",
          "<span class='font-bold'>Tracking</span>",
          "<span class='font-bold'>Télémétrie</span>"
        ],
        livrables: [
          "<span class='font-bold'>Dossier d'architecture</span>",
          "<span class='font-bold'>Procédures d'installation</span>",
          "<span class='font-bold'>Tableau de bord & alertes</span>",
          "<span class='font-bold'>Plan de maintenance</span>"
        ]
      }
    };
  },
  mounted() {
    const observer2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible2 = true;
            observer2.unobserve(this.$refs.sectionRef2);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer2.observe(this.$refs.sectionRef2);
  }
};
</script>

<style scoped>
/* Animation fade-in des li */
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
