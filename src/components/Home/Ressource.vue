<template>
  <section class="w-full  pb-[50px] lg:pb-12 lg:px-0">
    <div class="flex flex-col gap-5">
      <h2 class="w-[286px] h-[46px] font-['Be_Vietnam_Pro'] font-bold text-[36px] leading-[130px] text-[rgb(3,12,91)] mb-[50px] px-4 lg:mx-0">
        Notre blog
      </h2>

      <!-- Mobile: Scroll infini avec 1 carte à la fois -->
      <div class="lg:hidden w-full overflow-hidden">
        <div class="cards-scroll-container">
          <!-- Première série de cartes -->
          <div class="cards-track-mobile">
            <div
              class="card min-w-[280px] w-[280px] rounded-2xl overflow-hidden flex-shrink-0 flex flex-col h-full bg-white shadow-sm"
              v-for="(item, index) in resources"
              :key="`mobile-first-${index}`"
            >
              <img :src="item.image" alt="blog" class="w-full h-[200px] object-cover flex-shrink-0" />

              <div class="w-full flex flex-col gap-3 px-4 py-4 flex-1">
                <p class="text-xs text-gray-500 font-['Poppins']">
                  {{ item.date }}
                </p>
                <h3 class="font-['Poppins'] font-medium text-base leading-[120%] text-[#262626] line-clamp-2">
                  {{ item.title }}
                </h3>
                <p class="font-['Poppins'] text-sm leading-[1.5] text-[#696868] flex-1 line-clamp-3">
                  {{ item.description }}
                </p>
                
                <!-- Bouton Voir plus -->
                <div class="mt-auto pt-4 border-t border-gray-100">
                  <a 
                    href="https://delcomgroup-tech.org/post/infrastructure-it-fondations-de-la-transformation-digitale"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-2 text-[#F2DA46] font-['Poppins'] font-medium text-sm hover:text-[#e6c93d] transition-colors duration-200 group"
                  >
                    <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                    <span>Voir plus</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <!-- Deuxième série de cartes (pour l'effet infini) -->
          <div class="cards-track-mobile">
            <div
              class="card min-w-[280px] w-[280px] rounded-2xl overflow-hidden flex-shrink-0 flex flex-col h-full bg-white shadow-sm"
              v-for="(item, index) in resources"
              :key="`mobile-second-${index}`"
            >
              <img :src="item.image" alt="blog" class="w-full h-[200px] object-cover flex-shrink-0" />

              <div class="w-full flex flex-col gap-3 px-4 py-4 flex-1">
                <p class="text-xs text-gray-500 font-['Poppins']">
                  {{ item.date }}
                </p>
                <h3 class="font-['Poppins'] font-medium text-base leading-[120%] text-[#262626] line-clamp-2">
                  {{ item.title }}
                </h3>
                <p class="font-['Poppins'] text-sm leading-[1.5] text-[#696868] flex-1 line-clamp-3">
                  {{ item.description }}
                </p>
                
                <!-- Bouton Voir plus -->
                <div class="mt-auto pt-4 border-t border-gray-100">
                  <a 
                    href="https://delcomgroup-tech.org/post/infrastructure-it-fondations-de-la-transformation-digitale"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-2 text-[#F2DA46] font-['Poppins'] font-medium text-sm hover:text-[#e6c93d] transition-colors duration-200 group"
                  >
                    <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                    <span>Voir plus</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Dots indicateurs pour mobile -->
        <div class="flex justify-center gap-2 mt-6">
          <span
            v-for="(item, index) in resources"
            :key="`dot-${index}`"
            class="dot-indicator w-2 h-2 rounded-full bg-[#030C5B] opacity-30"
            :class="{ 'opacity-100': currentDotIndex === index }"
          ></span>
        </div>
      </div>

      <!-- Desktop: Navigation avec boutons -->
      <div class="hidden lg:block w-full overflow-hidden">
        <!-- TRACK -->
        <div 
          class="cards-track flex gap-[25px] transition-transform duration-300 ease-out will-change-transform items-stretch"
          ref="cardsTrack"
        >
          <div
            class="card min-w-[357px] rounded-2xl overflow-hidden flex-shrink-0 flex flex-col h-full bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
            v-for="(item, index) in resources"
            :key="`desktop-${index}`"
          >
            <img :src="item.image" alt="blog" class="w-full h-[260px] object-cover flex-shrink-0" />

            <div class="w-full flex flex-col gap-4 px-4 py-4 pb-5 flex-1">
              <p class="text-sm text-gray-500 font-['Poppins']">
                {{ item.date }}
              </p>
              <h3 class="font-['Poppins'] font-medium text-[22px] leading-[120%] text-[#262626]">
                {{ item.title }}
              </h3>
              <p class="font-['Poppins'] text-base leading-[1.5] text-[#696868] flex-1">
                {{ item.description }}
              </p>
              
              <!-- Bouton Voir plus -->
              <div class="mt-auto pt-4 border-t border-gray-100">
                <a 
                  href="https://delcomgroup-tech.org/post/infrastructure-it-fondations-de-la-transformation-digitale"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-2 text-[#F2DA46] font-['Poppins'] font-medium text-base hover:text-[#e6c93d] transition-colors duration-200 group"
                >
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                  <span>Voir plus</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- NAVIGATION Desktop -->
        <div class="w-[170px] h-[50px] flex gap-[30px] mx-auto mt-5">
          <button 
            class="w-[70px] h-[50px] px-[22px] py-[18px] border-none cursor-pointer flex items-center justify-center bg-[#F2DA46] transition-transform duration-300 ease-out hover:scale-105"
            @click="scrollPrev"
          >
            <img src="/src/assets/images/Vector.png" class="w-[26.08px] h-[14.72px] rotate-180" />
          </button>

          <button 
            class="w-[70px] h-[50px] px-[22px] py-[18px] border-none cursor-pointer flex items-center justify-center bg-[#030C5B] transition-transform duration-300 ease-out hover:scale-105"
            @click="scrollNext"
          >
            <img src="/src/assets/images/Vector.png" class="w-[26.08px] h-[14.72px]" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Ressource",
  data() {
    return {
      currentIndex: 0,
      cardWidth: 382,
      visibleCards: 3,
      currentDotIndex: 0,
      dotInterval: null,
      resources: [
        {
          image: "/src/assets/images/5bc9a83db92d8e5f3fbe6a50d31641056b3a006e.jpg",
          date: "04 Janvier 2026",
          title: "La fibre optique représente l'avenir des réseaux de télécommunication haut débit.",
          description:
            "La fibre optique représente l'avenir des réseaux de télécommunication haut débit. Elle offre des performances supérieures aux technologies traditionnelles comme le câble coaxial ou le DSL, permettant des vitesses de transfert de données beaucoup plus élevées."
        },
        {
          image: "/src/assets/images/9d4491c33414bcb6957c00f5a6537ada56d757d3.jpg",
          date: "04 Janvier 2026",
          title: "Les avantages de la fibre optique pour les entreprises",
          description:
            "La fibre optique offre de nombreux avantages pour les entreprises. Elle permet de transférer des données à des vitesses beaucoup plus élevées, ce qui est essentiel pour les entreprises qui ont besoin de transférer des données rapidement."
        },
        {
          image: "/src/assets/images/9b73655be0baadb454ee10d37c1ffafe38d6e50f.jpg",
          date: "04 Janvier 2026",
          title: "Les inconvénients de la fibre optique",
          description:
            "La fibre optique a également des inconvénients. Elle est plus chère à installer que les technologies traditionnelles, et elle est plus fragile. Elle est également plus sensible aux perturbations électromagnétiques."
        },
      ]
    };
  },
  methods: {
    scrollNext() {
      const track = this.$refs.cardsTrack;
      if (!track) return;
      
      const maxIndex = track.children.length - this.visibleCards;

      if (this.currentIndex < maxIndex) {
        this.currentIndex++;
        this.updateSlider();
      }
    },
    scrollPrev() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.updateSlider();
      }
    },
    updateSlider() {
      const track = this.$refs.cardsTrack;
      if (!track) return;
      
      track.style.transform = `translateX(-${this.currentIndex * this.cardWidth}px)`;
    },
    updateDotIndex() {
      // Mise à jour de l'index du dot basé sur l'animation
      // Cette fonction sera appelée périodiquement pour synchroniser les dots
      const animationDuration = 20000; // 20 secondes pour une boucle complète
      const cardsPerLoop = this.resources.length;
      const timePerCard = animationDuration / cardsPerLoop;
      
      // Calculer l'index basé sur le temps écoulé
      const elapsed = (Date.now() % animationDuration) / timePerCard;
      this.currentDotIndex = Math.floor(elapsed) % cardsPerLoop;
    },
    handleResize() {
      if (window.innerWidth >= 1024) {
        this.visibleCards = 3;
        this.cardWidth = 357 + 25;
        
        const track = this.$refs.cardsTrack;
        if (track && this.currentIndex > track.children.length - this.visibleCards) {
          this.currentIndex = Math.max(0, track.children.length - this.visibleCards);
          this.updateSlider();
        }
      }
    }
  },
  mounted() {
    window.addEventListener("resize", this.handleResize);
    this.handleResize();
    this.updateSlider();
    
    // Mise à jour périodique des dots sur mobile
    if (window.innerWidth < 1024) {
      this.dotInterval = setInterval(() => {
        this.updateDotIndex();
      }, 100); // Mise à jour toutes les 100ms
    }
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.handleResize);
    if (this.dotInterval) {
      clearInterval(this.dotInterval);
    }
  }
};
</script>

<style scoped>
.cards-track {
  transform: translateX(0);
}

/* Scroll infini pour mobile */
.cards-scroll-container {
  display: flex;
  width: fit-content;
  animation: scroll-infinite-mobile 20s linear infinite;
}

.cards-track-mobile {
  display: flex;
  align-items: stretch;
  gap: 15px;
  flex-shrink: 0;
}

@keyframes scroll-infinite-mobile {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.cards-scroll-container:hover {
  animation-play-state: paused;
}

/* Dots indicateurs */
.dot-indicator {
  transition: opacity 0.3s ease;
}
</style>
