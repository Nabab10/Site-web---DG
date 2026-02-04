<template> 
  <section class="relative w-full min-h-[582px] lg:h-[582px] py-[43px] px-4 lg:px-8 overflow-hidden flex items-center justify-center">
    <!-- Background -->
    <div 
      class="absolute inset-0 bg-cover bg-center z-0"
      :style="{ backgroundImage: `url(${backgroundGif})` }"
    ></div>
    
    <!-- Overlay -->
    <div class="absolute inset-0 bg-[#030C5B] opacity-55 z-[1]"></div>

    <!-- Content -->
    <div class="relative z-[2] w-full h-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-[10px] lg:gap-[10px]">
      <!-- Left section -->
      <div class="h-auto lg:h-[420px] pt-0 lg:pt-[90px] pb-0 lg:pb-[90px] flex justify-start">
        <div class="w-full lg:max-w-[516.5px] h-auto lg:h-[240px] flex flex-col gap-3 text-white">
          <h2 class="font-['Be_Vietnam_Pro'] font-bold text-[32px] lg:text-[40px] leading-[120%] m-0">
            Découvrez nos<br />
            Références
          </h2>

          <p class="font-['Inter'] font-normal text-[18px] lg:text-[20px] leading-[160%] m-0 text-center lg:text-left">
            Des missions réalisées, des résultats mesurables (36<br />
            références documentées)
          </p>

          <!-- Bouton Voir plus -->
          <div class="mt-4 lg:mt-6 flex justify-center lg:justify-start">
            <router-link 
              to="/references"
              class="savoir-btn flex items-center justify-center gap-[10px] w-[140px] sm:w-[160px] lg:w-auto h-[40px] sm:h-[45px]"
            >
              <span class="savoir-text text-[13px] sm:text-[14px] lg:text-base">Voir plus</span>
              <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="savoir-icon w-[11px] h-[11px] sm:w-[12px] sm:h-[12px] lg:w-auto lg:h-auto" />
            </router-link>
          </div>
        </div>
      </div>

      <!-- Right section -->
      <div class="w-full lg:max-w-[553.5px] h-auto lg:h-[496px] flex flex-col gap-5 items-center justify-center px-5 lg:px-0">
        <div 
          v-for="button in buttons"
          :key="button.id"
          class="ref-card group w-full lg:max-w-[553.5px] h-[60px] lg:h-[66px] bg-white/40 hover:bg-white rounded-[15px] px-[10px] lg:px-8 lg:py-[11px] py-[11px] flex items-center justify-start lg:justify-center gap-5 lg:gap-[30px] transition-colors duration-300 cursor-pointer"
          @click="goTo(button.link)"
          @mouseenter="isHovered = button.id"
          @mouseleave="isHovered = null"
        >
          <span class="w-11 h-11 flex items-center justify-center">
            <img 
              :src="isHovered === button.id ? button.hoverIcon : button.icon"
              :alt="button.text"
              class="ref-icon w-11 h-11 object-cover transition-all duration-300"
            />
          </span>
          <span class="ref-text w-auto lg:w-[200px] h-[30px] font-['Be_Vietnam_Pro'] font-bold text-[20px] lg:text-[24px] leading-[100%] text-white group-hover:text-[#030C5B] flex  transition-colors duration-300">
            {{ button.text }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import backgroundGif from '@/assets/images/57232124f1c091b139e0e94a3b656b79e77d7a60.gif'
import iconDefault from '@/assets/images/no-missile_17491387 1.png'
import iconHover from '@/assets/images/no-missile_17491387 1 (1).png'

export default {
  name: "Reference",

  data() {
    return {
      backgroundGif,
      iconDefault,
      iconHover,
      isHovered: null,
      buttons: [
        {
          id: 1,
          text: "FIBRE OPTIQUE",
          icon: iconDefault,
          hoverIcon: iconHover,
          link: "/references"
        },
        {
          id: 2,
          text: "QoS",
          icon: iconDefault,
          hoverIcon: iconHover,
          link: "/references"
        },
        {
          id: 3,
          text: "CEM",
          icon: iconDefault,
          hoverIcon: iconHover,
          link: "/references"
        },
        {
          id: 4,
          text: "FORMATIONS",
          icon: iconDefault,
          hoverIcon: iconHover,
          link: "/references"
        },
        {
          id: 5,
          text: "RESEAUX INFORMATIQUES",
          icon: iconDefault,
          hoverIcon: iconHover,
          link: "/references"
        }
      ]
    }
  },

  methods: {
    goTo(link) {
      this.$router.push(link)
    }
  }
}
</script>

<style scoped>
.ref-card:hover .ref-icon {
  /* L'image sera changée via JavaScript dans le template */
}

.savoir-btn {
  width: 160px;
  height: 45px;
  padding: 8px 15px;
  border-radius: 50px;
  background-color: #F2DA46;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.savoir-text {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: #030C5B;
  transition: color 0.3s ease;
}

.savoir-icon {
  width: 12px;
  height: 12px;
  opacity: 0;
  transform: translateX(-5px);
  transition: all 0.3s ease;
}

.savoir-btn:hover {
  width: 180px;
  background-color: #F2DA46;
}

.savoir-btn:hover .savoir-text {
  color: #030C5B;
}

.savoir-btn:hover .savoir-icon {
  opacity: 1;
  transform: translateX(0);
}
</style>
