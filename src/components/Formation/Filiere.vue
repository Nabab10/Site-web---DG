<template>
  <section
    ref="sectionRef"
    class="w-full bg-white mx-auto flex flex-col md:flex-row"
  >
    <!-- Bloc 1 -->
    <div
      class="filiere-block filiere-1 group relative w-full md:w-[720px] h-[280px] md:h-[340px] bg-site
             pt-8 md:pt-[64px] pr-4 md:pr-[61px] pb-8 md:pb-[64px] pl-4 md:pl-[61px]
             text-center overflow-hidden transition-all duration-700 ease-out mb-4 md:mb-0"
      :class="bloc1Class"
    >
      <div
        class="absolute inset-0 opacity-0
               group-hover:opacity-100 transition-opacity duration-300 z-0"
      ></div>

      <span
        class="absolute top-[10px] left-1/2 -translate-x-1/2
               text-[120px] md:text-[160px] font-bold leading-none
               text-[#d9dbe7] group-hover:text-white/20
               transition-colors duration-300 z-10"
      >
        1
      </span>

      <div class="relative z-20 flex flex-col items-center gap-4 md:gap-6">
        <h2
          class="font-montserrat font-bold
                 text-[20px] md:text-[28px] leading-[100%]
                 text-[#030C5B] group-hover:text-white
                 transition-colors duration-300"
        >
          Formations Réseaux &amp; Cybersécurité<br />
          (Cisco NetAcad)
        </h2>

        <button
  class="en-savoir-plus-btn opacity-0 translate-y-4
         group-hover:opacity-100 group-hover:translate-y-0
         mt-6 md:mt-8"
  @click="openCyber"
>
  <span class="en-savoir-plus-text">En savoir plus</span>
  <img
    src="@/assets/images/maki_arrow.png"
    alt="Arrow"
    class="en-savoir-plus-icon"
  />
</button>

      </div>
    </div>

    <!-- Bloc 2 -->
    <div
      class="filiere-block filiere-2 group relative w-full md:w-[720px] h-[280px] md:h-[340px] bg-site
             pt-8 md:pt-[64px] pr-4 md:pr-[61px] pb-8 md:pb-[64px] pl-4 md:pl-[61px]
             text-center overflow-hidden transition-all duration-700 ease-out"
      :class="bloc2Class"
    >
      <div
        class="absolute inset-0 opacity-0
               group-hover:opacity-100 transition-opacity duration-300 z-0"
      ></div>

      <span
        class="absolute top-[10px] left-1/2 -translate-x-1/2
               text-[120px] md:text-[160px] font-bold leading-none
               text-[#d9dbe7] group-hover:text-white/20
               transition-colors duration-300 z-10"
      >
        2
      </span>

      <div class="relative z-20 flex flex-col items-center gap-4 md:gap-6">
        <h2
          class="font-montserrat font-bold
                 text-[20px] md:text-[28px] leading-[100%]
                 text-[#030C5B] group-hover:text-white
                 transition-colors duration-300"
        >
          Formation Fibre optique<br />
          (théorie + pratique)
        </h2>

        <button
          class="en-savoir-plus-btn opacity-0 translate-y-4
                 group-hover:opacity-100 group-hover:translate-y-0
                 mt-6 md:mt-8"
          @click="openFibre"
        >
          <span class="en-savoir-plus-text">En savoir plus</span>
          <img
            src="@/assets/images/maki_arrow.png"
            alt="Arrow"
            class="en-savoir-plus-icon"
          />
        </button>
      </div>
    </div>

    <!-- MODAL FIBRE -->
    <transition name="fade">
      <div
        v-if="showFibreModal"
        class="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
      >
        <div
          class="relative  max-w-[1200px] w-[928px] h-[468px]
                 bg-gradient-to-r from-[#0619C1] to-[#030C5B]
                 flex overflow-hidden"
        >
          
          <button 
  @click="closeFibre" class="absolute top-4 right-4 text-white text-2xl z-20 font-bold"
  style="
    width: 20px;
    height: 25.016294479370117px;
    position: absolute;
    top: 27px;
    left: 879px;
    opacity: 1;
    color: #030C5B;
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 24px;
    line-height: 1;
    
  "
>
  ✕
</button>


          <div class="w-1/2 p-10 text-white flex flex-col justify-center gap-6">
            <h2
  class="font-montserrat font-bold"
  style="
    width: 486px;
    height: 58px;
    position: absolute;
    top: 101px;
    left: 36px;
    font-size: 24px;
    line-height: 100%;
    letter-spacing: 0%;
    opacity: 1;
  "
>
  Formation Fibre optique (théorie + pratique)
</h2>


            <p
  style="
    width: 445px;
    height: 150px;
    position: absolute;
    top: 184px;
    left: 36px;
    font-family: 'Be Vietnam Pro';
    font-weight: 400;
    font-size: 20px;
    line-height: 150%;
    letter-spacing: 0%;
    opacity: 1;
  "
>
  Comprendre, installer, mesurer et maintenir les réseaux fibre
  (FTTH / OSP) avec TP et équipements.
  <br /><br />
  <strong style="font-weight: 400;">Compétences :</strong><br />
  préparation, soudure, mesures (OTDR / power),
  recette, diagnostic.
</p>

          </div>

          <div
            class="w-1/2 bg-cover bg-center"
            :style="{ backgroundImage: `url(${fibreImg})`, width: '432px',
    height: '509px',
    position: 'absolute',
    left: '496px',
    opacity: 1, }"
          ></div>
        </div>
      </div>
    </transition>

    <!-- MODAL CYBER -->
<transition name="fade">
  <div
    v-if="showCyberModal"
    class="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
  >
    <div
      class="relative max-w-[1200px] w-[928px] h-[468px]
             bg-gradient-to-r from-[#0619C1] to-[#030C5B]
             flex overflow-hidden"
    >
      <button class="absolute top-4 right-4 text-white text-2xl z-20 font-bold"
        @click="closeCyber"
        style="
          width: 20px;
          height: 25.016294479370117px;
          position: absolute;
          top: 27px;
          left: 879px;
          opacity: 1;
          color: #030C5B;
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 24px;
          line-height: 1;
        "
      >
        ✕
      </button>

      <div class="w-1/2 p-10 text-white flex flex-col justify-center gap-6">
        <h2
          class="font-montserrat font-bold"
          style="
            width: 486px;
            height: 58px;
            position: absolute;
            top: 101px;
            left: 36px;
            font-size: 24px;
            line-height: 100%;
            letter-spacing: 0%;
            opacity: 1;
          "
        >
           Formations Réseaux & Cybersécurité (Cisco NetAcad)
        </h2>

        <p
          style="
            width: 415px;
            height: 150px;
            position: absolute;
            top: 184px;
            left: 36px;
            font-family: 'Be Vietnam Pro';
            font-weight: 400;
            font-size: 20px;
            line-height: 120%;
            letter-spacing: 0%;
            opacity: 1;
          "
        >
          Parcours structurés (CCNA, CyberOps…) avec progression, évaluations et attestation/certification selon le programme.
          <br /><br />
          <strong style="font-weight: 400;"></strong><br />
          Techniciens réseau, ingénieurs, équipes IT, étudiants, entreprises
        </p>
      </div>

      <div
  class="w-1/2 bg-cover bg-center"
  :style="{
    backgroundImage: `url(${cyberImg})`
    
  }"
></div>

    </div>
  </div>
</transition>

  </section>
</template>

<script>
import fibreImg from "@/assets/Formations/664f611826cd0eb532148b83b3722c034bc6608b.jpg";
import cyberImg from "@/assets/Formations/08b11ff1debf2306631bd0926d84d9c9d3ea2507.jpg"

export default {
  name: "Filiere",
  data() {
  return {
    visible: false,
    showFibreModal: false,
    showCyberModal: false,
    fibreImg,
    cyberImg
  }
},
  computed: {
    bloc1Class() {
      return this.visible
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-24"
    },
    bloc2Class() {
      return this.visible
        ? "opacity-100 translate-x-0"
        : "opacity-0 translate-x-24"
    }
  },
  methods: {
  openFibre() {
    this.showFibreModal = true
  },
  closeFibre() {
    this.showFibreModal = false
  },
  openCyber() {
    this.showCyberModal = true
  },
  closeCyber() {
    this.showCyberModal = false
  }
},
  mounted() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting
      },
      { threshold: 0.3 }
    )

    observer.observe(this.$refs.sectionRef)
  }
}
</script>

<style scoped>
/* ⚠️ STRICTEMENT IDENTIQUE À TON CODE – RIEN TOUCHÉ */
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

.en-savoir-plus-btn {
  width: 160px;
  height: 40px;
  padding: 8px 16px;
  border-radius: 50px;
  background: #f2da46;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
}

.en-savoir-plus-text {
  font-family: Montserrat;
  font-weight: 500;
  font-size: 14px;
  line-height: 100%;
  color: #030c5b;
}

.en-savoir-plus-icon {
  width: 10px;
  height: 10px;
  opacity: 0;
  transform: translateX(-5px);
  transition: all 0.3s ease;
}

.en-savoir-plus-btn:hover {
  width: 180px;
}

.en-savoir-plus-btn:hover .en-savoir-plus-icon {
  opacity: 1;
  transform: translateX(0);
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

@media (min-width: 768px) {
  .en-savoir-plus-btn {
    width: 180px;
    height: 48px;
  }

  .en-savoir-plus-text {
    font-size: 16px;
  }

  .en-savoir-plus-icon {
    width: 12px;
    height: 12px;
  }
}
</style>
