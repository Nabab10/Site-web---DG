<template>
  <section
    ref="sectionRef"
    class="w-full px-5 py-10 sm:py-12 md:py-16 lg:py-20 bg-site"
  >
    <!-- Title -->
    <div
      :class="[
        'text-center mb-6 sm:mb-8 md:mb-10 lg:mb-14 group transition-all duration-800 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
      ]"
    >
      <h2
        class="font-montserrat font-bold text-xl sm:text-2xl md:text-2xl lg:text-[32px] leading-[100%] tracking-[0%]
               bg-gradient-to-r from-[#0C59C1] to-[#1C448A] bg-clip-text text-transparent"
      >
        FAQ
      </h2>

      <div
        class="w-[80px] sm:w-[100px] md:w-[120px] lg:w-[150px] h-[3px] sm:h-[4px] md:h-[5px] lg:h-[6px] bg-[#FFB700] rounded-[12px] mx-auto mt-2 sm:mt-2 md:mt-2 lg:mt-3
               transition-all duration-300 ease-out group-hover:w-[140px] sm:group-hover:w-[160px] md:group-hover:w-[200px] lg:group-hover:w-[260px]"
      ></div>
    </div>

    <!-- FAQ items -->
    <div class="max-w-5xl mx-auto space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6">
      <div
        v-for="(item, index) in faqs"
        :key="index"
        @click="toggle(index)"
        class="w-full max-w-[980px] mx-auto p-4 sm:p-5 rounded-lg flex flex-col gap-2 bg-gradient-to-l from-[#0619C1] to-[#030C5B] backdrop-blur-[25px] shadow-[0px_5px_10px_2px_rgba(140,136,136,0.25)] shadow-inner-[inset_4px_4px_4px_0px_rgba(254,254,254,0.25)] cursor-pointer transition-all duration-300 ease-out"
        :class="[
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
          activeIndex === index ? 'bg-gradient-to-r from-[#0619C1] to-[#030C5B] p-9 sm:p-10' : ''
        ]"
        :style="{ transitionDelay: `${index * 150}ms` }"
      >
        <!-- Question + icon -->
        <div class="flex items-center justify-between">
          <span class="w-full font-[Be_Vietnam_Pro] font-medium text-white text-[18px] lg:text-[28px]">
            {{ item.question }}
          </span>

          <img
            :src="activeIndex === index ? minusIcon : plusIcon"
            alt="toggle faq"
            class="w-6 h-6 transition-transform duration-300 ease-out"
            :class="activeIndex === index ? 'rotate-180' : ''"
          />
        </div>

        <!-- Answer -->
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-300 ease-in"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-40"
          leave-from-class="opacity-100 max-h-40"
          leave-to-class="opacity-0 max-h-0"
        >
          <p
            v-if="activeIndex === index"
            class="mt-2 font-[Be_Vietnam_Pro] font-medium text-white text-[18px] lg:text-[22px] leading-tight"
          >
            {{ item.answer }}
          </p>
        </transition>
      </div>
    </div>
  </section>
</template>

<script>
import plusIcon from '/src/assets/images/ic_round-add.png'
import minusIcon from '/src/assets/images/line-md_minus.png'

export default {
  name: 'Faq',
  data() {
    return {
      activeIndex: null,
      isVisible: false,
      plusIcon,
      minusIcon,
      faqs: [
        {
          question: 'Sur quels types de sites intervenez-vous ?',
          answer:
            'Sites radio, bâtiments, environnements sensibles, sites industriels.'
        },
        {
          question: 'Livrez-vous un certificat ?',
          answer:
            'Selon le cadre contractuel et les exigences applicables, nous livrons un rapport et, si prévu, une attestation/avis de conformité.'
        },
        {
          question: 'Quel délai ?',
          answer:
            'Selon la zone et le périmètre, une restitution peut être faite rapidement après la campagne de mesure.'
        }
      ]
    }
  },
  mounted() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible = true
            observer.unobserve(this.$refs.sectionRef)
          }
        })
      },
      { threshold: 0.25 }
    )

    observer.observe(this.$refs.sectionRef)
  },
  methods: {
    toggle(index) {
      this.activeIndex = this.activeIndex === index ? null : index
    }
  }
}
</script>

<style scoped>
/* Juste pour éviter de refaire un CSS complet, ici c'est min-max height pour l'animation */
.faq-answer {
  max-height: 10rem;
}
</style>
