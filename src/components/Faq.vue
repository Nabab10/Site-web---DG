<template>
  <section id="faq" ref="sectionRef" class="max-w-[95%] sm:max-w-[90%] md:max-w-[98%] lg:max-w-5xl mx-auto px-4 sm:px-5 md:px-6 lg:px-5 py-8 md:py-16 lg:py-20">
    <!-- Title -->
    <div
      :class="[
        'text-center mb-10 sm:mb-12 md:mb-14 lg:mb-16 group transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
      ]"
    >
      <h2
        class="font-montserrat font-bold text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] leading-[120%] tracking-tight text-center
               bg-gradient-to-r from-[#0C59C1] via-[#1C448A] to-[#0C59C1]
               bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient"
      >
        Questions Fréquentes
      </h2>

      <div
        class="w-[100px] sm:w-[120px] md:w-[140px] lg:w-[150px] h-[5px] sm:h-[6px] md:h-[7px] lg:h-[8px] bg-gradient-to-r from-[#F2DA46] via-[#FFD700] to-[#F2DA46] rounded-full mx-auto mt-3 sm:mt-4 md:mt-4 lg:mt-5
               transition-all duration-500 ease-out shadow-lg shadow-[#F2DA46]/50
               group-hover:w-[180px] sm:group-hover:w-[220px] md:group-hover:w-[260px] lg:group-hover:w-[300px]"
      ></div>
    </div>

    <!-- FAQ items -->
    <div class="space-y-4 sm:space-y-5 md:space-y-6">
      <div
        v-for="(item, index) in faqs"
        :key="index"
        @click="toggle(index)"
        :style="{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }"
        :class="[
          'mx-auto cursor-pointer transition-all duration-300 ease-out flex flex-col rounded-xl overflow-hidden relative',
          'bg-white shadow-md hover:shadow-xl border-2',
          'mb-0',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
          activeIndex === index
            ? 'border-[#F2DA46] ring-2 ring-[#F2DA46] ring-opacity-40 shadow-lg shadow-[#F2DA46]/20'
            : 'border-gray-200 hover:border-[#F2DA46]/50'
        ]"
      >
        <!-- Question Header -->
        <div
          :class="[
            'flex items-center justify-between px-5 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 relative',
            'bg-gray-400 transition-all duration-300',
            activeIndex === index ? 'bg-gray-500' : ''
          ]"
        >
          <!-- Barre jaune accent -->
          <div
            v-if="activeIndex === index"
            class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F2DA46] via-[#FFD700] to-[#F2DA46]"
          ></div>
          <span
            class="flex-1 pr-4 text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] leading-[140%] tracking-tight
                   font-bevietnam font-semibold text-white"
          >
            {{ item.question }}
          </span>

          <div
            :class="[
              'flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300',
              activeIndex === index 
                ? 'bg-[#F2DA46] hover:bg-[#FFD700] shadow-lg shadow-[#F2DA46]/40 rotate-180' 
                : 'bg-white/20 hover:bg-white/30 rotate-0'
            ]"
          >
            <svg
              class="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300"
              :class="activeIndex === index ? 'text-[#030C5B] rotate-180' : 'text-white rotate-0'"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <!-- Answer -->
        <transition
          name="expand"
          @enter="enter"
          @after-enter="afterEnter"
          @leave="leave"
          @after-leave="afterLeave"
        >
          <div
            v-if="activeIndex === index"
            class="overflow-hidden"
          >
            <div class="px-5 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 bg-gradient-to-br from-gray-50 to-[#F2DA46]/5 relative">
              <!-- Ligne jaune décorative à gauche -->
              <div class="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F2DA46] to-[#FFD700]"></div>
              <p
                class="text-[14px] sm:text-[15px] md:text-[16px] lg:text-[17px] leading-[160%] tracking-wide
                       font-bevietnam font-normal text-gray-700 pl-2"
              >
                {{ item.answer }}
              </p>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Faq',
  data() {
    return {
      activeIndex: null,
      isVisible: false,
      faqs: [
        {
          question: "Quels services propose DELCOM Group ?",
          answer:
            "DELCOM Group propose plusieurs services spécialisés : mesures et audits des rayonnements électromagnétiques (RNI/CEM), réseaux informatiques et télécommunications, déploiement de la fibre optique, et formation pratique aux métiers du numérique. Nous sommes agréés ARCEP et MTFP, garantissant la qualité et la conformité de nos prestations."
        },
        {
          question: "Qu'est-ce qu'un audit RNI/CEM ?",
          answer:
            "Un audit RNI/CEM (Rayonnements Non Ionisants / Compatibilité Électromagnétique) consiste à mesurer et analyser les niveaux d'exposition aux champs électromagnétiques dans un environnement donné. Cet audit permet d'évaluer la conformité réglementaire et d'identifier les éventuels risques pour la santé et l'environnement."
        },
        {
          question: "Pourquoi choisir DELCOM Group pour le déploiement de la fibre optique ?",
          answer:
            "DELCOM Group dispose de l'agrément ARCEP, ce qui garantit notre expertise et notre conformité aux normes en vigueur. Notre équipe expérimentée assure un déploiement de qualité, respectant les délais et les contraintes techniques. Nous intervenons sur tout type de projets, du raccordement individuel aux infrastructures collectives."
        },
        {
          question: "Quelles formations proposez-vous ?",
          answer:
            "Nous proposons des formations pratiques aux métiers du numérique, couvrant notamment les réseaux informatiques, les télécommunications, et les technologies de l'information. Nos formations sont conçues pour répondre aux besoins du marché et permettent d'acquérir des compétences directement applicables en entreprise."
        },
        {
          question: "Comment obtenir un devis pour vos services ?",
          answer:
            "Pour obtenir un devis personnalisé, vous pouvez remplir le formulaire de demande de devis disponible sur notre site web ou nous contacter directement via nos coordonnées. Notre équipe analysera vos besoins et vous proposera une solution adaptée avec un devis détaillé dans les plus brefs délais."
        }
      ]
    }
  },
  mounted() {
    // Afficher immédiatement le contenu
    this.isVisible = true
    
    // Optionnel : animation au scroll
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.isVisible = true
          observer.unobserve(this.$refs.sectionRef)
        }
      },
      { threshold: 0.1 }
    )

    if (this.$refs.sectionRef) {
      observer.observe(this.$refs.sectionRef)
    }
  },
  methods: {
    toggle(index) {
      this.activeIndex = this.activeIndex === index ? null : index
    },
    // Animations pour l'expansion/réduction
    enter(el) {
      el.style.height = '0'
      el.style.opacity = '0'
    },
    afterEnter(el) {
      el.style.height = el.scrollHeight + 'px'
      el.style.opacity = '1'
    },
    leave(el) {
      el.style.height = el.scrollHeight + 'px'
      el.style.opacity = '1'
      // Force reflow
      el.offsetHeight
      el.style.height = '0'
      el.style.opacity = '0'
    },
    afterLeave(el) {
      el.style.height = ''
      el.style.opacity = ''
    }
  }
}
</script>

<style scoped>
.expand-enter-active,
.expand-leave-active {
  transition: height 0.3s ease, opacity 0.3s ease;
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  height: 0;
  opacity: 0;
}

@keyframes gradient {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient {
  animation: gradient 3s ease infinite;
}
</style>
