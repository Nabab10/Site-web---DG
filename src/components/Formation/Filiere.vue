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
      <!-- Overlay -->
      <div
        class="absolute inset-0 opacity-0
               group-hover:opacity-100 transition-opacity duration-300 z-0"
      ></div>

      <!-- Numéro -->
      <span
        class="absolute top-[10px] left-1/2 -translate-x-1/2
               text-[120px] md:text-[160px] font-bold leading-none
               text-[#d9dbe7] group-hover:text-white/20
               transition-colors duration-300 z-10"
      >
        1
      </span>

      <!-- Contenu -->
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
      <!-- Overlay -->
      <div
        class="absolute inset-0 opacity-0
               group-hover:opacity-100 transition-opacity duration-300 z-0"
      ></div>

      <!-- Numéro -->
      <span
        class="absolute top-[10px] left-1/2 -translate-x-1/2
               text-[120px] md:text-[160px] font-bold leading-none
               text-[#d9dbe7] group-hover:text-white/20
               transition-colors duration-300 z-10"
      >
        2
      </span>

      <!-- Contenu -->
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
  </section>
</template>

<script>
export default {
  name: "Filiere",
  data() {
    return {
      visible: false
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
/* Base commune */
.filiere-block {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

/* Teinte couleur */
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

/* Bouton */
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

/* Images hover */
.filiere-1:hover {
  background-image: url("@/assets/Formations/664f611826cd0eb532148b83b3722c034bc6608b.jpg");
}

.filiere-2:hover {
  background-image: url("@/assets/Formations/08b11ff1debf2306631bd0926d84d9c9d3ea2507.jpg");
}

/* Responsive */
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
