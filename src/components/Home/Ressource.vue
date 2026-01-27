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
              class="card min-w-[280px] w-[280px] rounded-2xl overflow-hidden flex-shrink-0 flex flex-col h-full group"
              v-for="(item, index) in resources"
              :key="`mobile-first-${index}`"
            >
              <div class="relative w-full h-[200px] overflow-hidden">
                <img :src="item.image" alt="blog" class="w-full h-full object-cover flex-shrink-0 transition-opacity duration-300 group-hover:opacity-70" />
                <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>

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
              class="card min-w-[280px] w-[280px] rounded-2xl overflow-hidden flex-shrink-0 flex flex-col h-full group"
              v-for="(item, index) in resources"
              :key="`mobile-second-${index}`"
            >
              <div class="relative w-full h-[200px] overflow-hidden">
                <img :src="item.image" alt="blog" class="w-full h-full object-cover flex-shrink-0 transition-opacity duration-300 group-hover:opacity-70" />
                <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>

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

      <!-- Desktop: Affichage des 3 cartes simultanément -->
      <div class="hidden lg:flex w-full gap-[25px] items-stretch">
        <div
          class="card flex-1 rounded-2xl overflow-hidden flex flex-col h-full transition-shadow duration-300 group"
          v-for="(item, index) in resources"
          :key="`desktop-${index}`"
        >
          <div class="relative w-full h-[260px] overflow-hidden">
            <img :src="item.image" alt="blog" class="w-full h-full object-cover flex-shrink-0 transition-opacity duration-300 group-hover:opacity-70" />
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
          </div>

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
    </div>
  </section>
</template>

<script>
import blog1 from '@/assets/images/blogs/blog1.jpg'
import blog2 from '@/assets/images/blogs/blog2.jpg'

export default {
  name: "Ressource",
  data() {
    return {
      currentDotIndex: 0,
      dotInterval: null,
      resources: [
        {
          image: blog1,
          date: "04 Janvier 2026",
          title: "La fibre optique représente l'avenir des réseaux de télécommunication haut débit.",
          description:
            "La fibre optique représente l'avenir des réseaux de télécommunication haut débit. Elle offre des performances supérieures aux technologies traditionnelles comme le câble coaxial ou le DSL, permettant des vitesses de transfert de données beaucoup plus élevées."
        },
        {
          image: blog2,
          date: "04 Janvier 2026",
          title: "Les avantages de la fibre optique pour les entreprises",
          description:
            "La fibre optique offre de nombreux avantages pour les entreprises. Elle permet de transférer des données à des vitesses beaucoup plus élevées, ce qui est essentiel pour les entreprises qui ont besoin de transférer des données rapidement."
        },
        {
          image: blog2,
          date: "04 Janvier 2026",
          title: "Les inconvénients de la fibre optique",
          description:
            "La fibre optique a également des inconvénients. Elle est plus chère à installer que les technologies traditionnelles, et elle est plus fragile. Elle est également plus sensible aux perturbations électromagnétiques."
        },
      ]
    };
  },
  methods: {
    updateDotIndex() {
      const animationDuration = 20000; // 20 secondes pour une boucle complète
      const cardsPerLoop = this.resources.length;
      const timePerCard = animationDuration / cardsPerLoop;
      
      // Calculer l'index basé sur le temps écoulé
      const elapsed = (Date.now() % animationDuration) / timePerCard;
      this.currentDotIndex = Math.floor(elapsed) % cardsPerLoop;
    }
  },
  mounted() {
    // Mise à jour périodique des dots sur mobile
    if (window.innerWidth < 1024) {
      this.dotInterval = setInterval(() => {
        this.updateDotIndex();
      }, 100); // Mise à jour toutes les 100ms
    }
  },
  beforeUnmount() {
    if (this.dotInterval) {
      clearInterval(this.dotInterval);
    }
  }
};
</script>

<style scoped>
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
