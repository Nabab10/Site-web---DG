<template>
  <section
    ref="sectionRef"
    class="w-full bg-white mx-auto flex flex-col md:flex-row px-4 sm:px-6 md:px-8 lg:px-0"
  >
    <!-- Bloc 1 -->
    <div
      class="filiere-block filiere-1 group relative w-full md:w-[720px] h-[200px] sm:h-[240px] md:h-[280px] lg:h-[340px]
             pt-4 sm:pt-6 md:pt-8 lg:pt-[64px] pr-2 sm:pr-3 md:pr-4 lg:pr-[61px]
             pb-4 sm:pb-6 md:pb-8 lg:pb-[64px] pl-2 sm:pl-3 md:pl-4 lg:pl-[61px]
             text-center overflow-hidden transition-all duration-700 ease-out mb-4 md:mb-0 mx-auto"
      :class="bloc1Class"
    >
      <div
        class="absolute inset-0 bg-black/5 opacity-0
               group-hover:opacity-100 transition-opacity duration-300 z-0"
      ></div>

      <span
        class="absolute top-2 sm:top-3 md:top-[10px] left-1/2 -translate-x-1/2
               text-[80px] sm:text-[100px] md:text-[120px] lg:text-[160px] font-bold leading-none
               text-[#d9dbe7] group-hover:text-white/20
               transition-colors duration-300 z-10"
      >
        1
      </span>

      <div class="relative z-20 flex flex-col items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6">
        <h2
          class="font-montserrat font-bold
                 text-[16px] sm:text-[18px] md:text-[22px] lg:text-[28px] leading-[100%]
                 text-[#030C5B] group-hover:text-white
                 transition-colors duration-300 text-center"
        >
          Formations Réseaux &amp; Cybersécurité<br />
          (Cisco NetAcad)
        </h2>

        <button
          class="w-[120px] sm:w-[140px] md:w-[160px] lg:w-[180px] h-[32px] sm:h-[36px] md:h-[40px] lg:h-[48px]
                 px-3 sm:px-4 md:px-5 lg:px-[20px] py-1 sm:py-2 md:py-[10px] lg:py-[14px]
                 bg-[#F2DA46] rounded-full flex items-center justify-center gap-1 sm:gap-2
                 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
                 mt-4 sm:mt-5 md:mt-6 lg:mt-8 transition-all duration-300 hover:w-[140px] md:hover:w-[160px] lg:hover:w-[180px]"
          @click="openCyber"
        >
          <span
            class="font-montserrat font-medium text-[12px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-[100%]
                   text-[#030C5B] transition-colors duration-300"
          >
            En savoir plus
          </span>
          <img
            src="@/assets/images/maki_arrow.png"
            alt="Arrow"
            class="w-3 sm:w-4 md:w-5 lg:w-6 h-3 sm:h-4 md:h-5 lg:h-6 opacity-0
                   group-hover:opacity-100 group-hover:translate-x-0
                   -translate-x-1 transition-all duration-300"
          />
        </button>
      </div>
    </div>

    <!-- Bloc 2 -->
    <div
      class="filiere-block filiere-2 group relative w-full md:w-[720px] h-[200px] sm:h-[240px] md:h-[280px] lg:h-[340px]
             pt-4 sm:pt-6 md:pt-8 lg:pt-[64px] pr-2 sm:pr-3 md:pr-4 lg:pr-[61px]
             pb-4 sm:pb-6 md:pb-8 lg:pb-[64px] pl-2 sm:pl-3 md:pl-4 lg:pl-[61px]
             text-center overflow-hidden transition-all duration-700 ease-out mx-auto"
      :class="bloc2Class"
    >
      <div
        class="absolute inset-0 bg-black/5 opacity-0
               group-hover:opacity-100 transition-opacity duration-300 z-0"
      ></div>

      <span
        class="absolute top-2 sm:top-3 md:top-[10px] left-1/2 -translate-x-1/2
               text-[80px] sm:text-[100px] md:text-[120px] lg:text-[160px] font-bold leading-none
               text-[#d9dbe7] group-hover:text-white/20
               transition-colors duration-300 z-10"
      >
        2
      </span>

      <div class="relative z-20 flex flex-col items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6">
        <h2
          class="font-montserrat font-bold
                 text-[16px] sm:text-[18px] md:text-[22px] lg:text-[28px] leading-[100%]
                 text-[#030C5B] group-hover:text-white
                 transition-colors duration-300 text-center"
        >
          Formation Fibre optique<br />
          (théorie + pratique)
        </h2>

        <button
          class="w-[120px] sm:w-[140px] md:w-[160px] lg:w-[180px] h-[32px] sm:h-[36px] md:h-[40px] lg:h-[48px]
                 px-3 sm:px-4 md:px-5 lg:px-[20px] py-1 sm:py-2 md:py-[10px] lg:py-[14px]
                 bg-[#F2DA46] rounded-full flex items-center justify-center gap-1 sm:gap-2
                 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
                 mt-4 sm:mt-5 md:mt-6 lg:mt-8 transition-all duration-300 hover:w-[140px] md:hover:w-[160px] lg:hover:w-[180px]"
          @click="openFibre"
        >
          <span
            class="font-montserrat font-medium text-[12px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-[100%]
                   text-[#030C5B] transition-colors duration-300"
          >
            En savoir plus
          </span>
          <img
            src="@/assets/images/maki_arrow.png"
            alt="Arrow"
            class="w-3 sm:w-4 md:w-5 lg:w-6 h-3 sm:h-4 md:h-5 lg:h-6 opacity-0
                   group-hover:opacity-100 group-hover:translate-x-0
                   -translate-x-1 transition-all duration-300"
          />
        </button>
      </div>
    </div>

    <!-- MODAL FIBRE -->
    <transition name="fade">
      <div
        v-if="showFibreModal"
        class="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      >
        <div
          class="relative w-full max-w-[90%] sm:max-w-[95%] md:max-w-[928px] h-auto sm:h-[400px] md:h-[468px]
                 bg-gradient-to-r from-[#0619C1] to-[#030C5B] flex overflow-hidden rounded-[10px]"
        >
          <button
            @click="closeFibre"
            class="absolute top-3 sm:top-4 right-3 sm:right-4 text-white text-lg sm:text-2xl z-20 font-bold"
          >
            ✕
          </button>

          <div class="w-full md:w-1/2 p-4 sm:p-6 md:p-10 text-white flex flex-col justify-center gap-4 sm:gap-6">
            <h2
              class="font-montserrat font-bold text-[18px] sm:text-[20px] md:text-[24px] leading-[100%] mb-2 sm:mb-4"
            >
              Formation Fibre optique (théorie + pratique)
            </h2>

            <p
              class="font-bevietnam text-[14px] sm:text-[16px] md:text-[20px] leading-[150%]"
            >
              Comprendre, installer, mesurer et maintenir les réseaux fibre (FTTH / OSP) avec TP et équipements.
              <br /><br />
              <strong>Compétences :</strong><br />
              préparation, soudure, mesures (OTDR / power), recette, diagnostic.
            </p>
          </div>

          <div
            class="hidden md:block md:w-1/2 bg-cover bg-center"
            :style="{ backgroundImage: `url(${fibreImg})`, width: '432px', height: '509px' }"
          ></div>
        </div>
      </div>
    </transition>

    <!-- MODAL CYBER -->
    <transition name="fade">
      <div
        v-if="showCyberModal"
        class="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      >
        <div
          class="relative w-full max-w-[90%] sm:max-w-[95%] md:max-w-[928px] h-auto sm:h-[400px] md:h-[468px]
                 bg-gradient-to-r from-[#0619C1] to-[#030C5B] flex overflow-hidden rounded-[10px]"
        >
          <button
            @click="closeCyber"
            class="absolute top-3 sm:top-4 right-3 sm:right-4 text-white text-lg sm:text-2xl z-20 font-bold"
          >
            ✕
          </button>

          <div class="w-full md:w-1/2 p-4 sm:p-6 md:p-10 text-white flex flex-col justify-center gap-4 sm:gap-6">
            <h2
              class="font-montserrat font-bold text-[18px] sm:text-[20px] md:text-[24px] leading-[100%] mb-2 sm:mb-4"
            >
              Formations Réseaux & Cybersécurité (Cisco NetAcad)
            </h2>

            <p
              class="font-bevietnam text-[14px] sm:text-[16px] md:text-[20px] leading-[120%]"
            >
              Parcours structurés (CCNA, CyberOps…) avec progression, évaluations et attestation/certification selon le programme.
              <br /><br />
              Techniciens réseau, ingénieurs, équipes IT, étudiants, entreprises
            </p>
          </div>

          <div
            class="hidden md:block md:w-1/2 bg-cover bg-center"
            :style="{ backgroundImage: `url(${cyberImg})`, width: '432px', height: '509px' }"
          ></div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script>
import fibreImg from "@/assets/Formations/08b11ff1debf2306631bd0926d84d9c9d3ea2507.webp";
import cyberImg from "@/assets/Formations/c3dfb46e11be2d9ef77f4819accd9cece4bd390d (1).webp";

export default {
  name: "Filiere",
  data() {
    return {
      visible: false,
      showFibreModal: false,
      showCyberModal: false,
      fibreImg,
      cyberImg
    };
  },
  computed: {
    bloc1Class() {
      return this.visible
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-10";
    },
    bloc2Class() {
      return this.visible
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-10";
    }
  },
  methods: {
    openFibre() {
      this.showFibreModal = true;
    },
    closeFibre() {
      this.showFibreModal = false;
    },
    openCyber() {
      this.showCyberModal = true;
    },
    closeCyber() {
      this.showCyberModal = false;
    }
  },
  mounted() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting;
      },
      { threshold: 0.3 }
    );

    observer.observe(this.$refs.sectionRef);
  }
};
</script>

<style scoped>
.filiere-block {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.filiere-block::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #030c5b38;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 1;
}

.filiere-block:hover::before {
  opacity: 1;
}

.filiere-1:hover {
  background-image: url("@/assets/Formations/664f611826cd0eb532148b83b3722c034bc6608b.jpg");
}

.filiere-2:hover {
  background-image: url("@/assets/Formations/08b11ff1debf2306631bd0926d84d9c9d3ea2507.jpg");
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
