<template>
  <section
    ref="sectionRef"
    class="max-w-5xl mx-auto px-5 py-10 md:py-20 bg-site"
  >
    <!-- Title -->
    <div
      :class="[
        'text-center mb-8 md:mb-14 group transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
      ]"
    >
      <h2
        class="font-montserrat font-bold text-[24px] md:text-[32px] leading-[100%] tracking-[0%]
               bg-gradient-to-r from-[#0C59C1] to-[#1C448A]
               bg-clip-text text-transparent"
      >
        FAQ RNI HF/BF
      </h2>

      <div
        class="w-[100px] md:w-[150px] h-[4px] md:h-[6px] bg-[#FFB700] rounded-[12px] mx-auto mt-3
               transition-all duration-300 ease-out
               group-hover:w-[180px] md:group-hover:w-[300px]"
      ></div>
    </div>

    <!-- FAQ items -->
    <div
      v-for="(item, index) in faqs"
      :key="index"
      @click="toggle(index)"
      :style="{ transitionDelay: `${index * 150}ms` }"
      :class="[
        'mx-auto cursor-pointer transition-all duration-500 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        activeIndex === index
          ? 'w-full h-auto md:h-[158px] px-4 md:px-[40px] py-4 md:py-[35px] gap-4 md:gap-[20px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]'
          : 'w-full h-auto md:h-[70px] px-4 md:px-[40px] py-3 md:py-[15px] gap-4 md:gap-[60px] bg-gradient-to-l from-[#0619C1] to-[#030C5B]'
      ]"
      class="flex flex-col justify-center rounded-[10px]
             backdrop-blur-[25px]
             shadow-[0px_5px_10px_2px_#8C888840]
             shadow-[inset_4px_4px_4px_0px_#FEFEFE40]
             mb-4 md:mb-6"
    >
      <!-- Question + icon -->
      <div class="flex items-center justify-between">
        <span
          class="w-full md:w-[800px] h-auto md:h-[35px]
                 font-bevietnam font-medium
                 text-[18px] md:text-[28px] leading-[100%]
                 text-white"
        >
          {{ item.question }}
        </span>

        <img
          :src="activeIndex === index ? minusIcon : plusIcon"
          alt="toggle faq"
          class="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300"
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
          class="mt-3 md:mt-4 w-full md:w-[910px]
                 font-bevietnam font-medium
                 text-[16px] md:text-[22px] leading-[100%]
                 text-white"
        >
          {{ item.answer }}
        </p>
      </transition>
    </div>
  </section>
</template>

<script>
import plusIcon from '/src/assets/images/ic_round-add.png'
import minusIcon from '/src/assets/images/line-md_minus.png'

export default {
  name: 'FaqRni',
  data() {
    return {
      activeIndex: null,
      isVisible: false,
      plusIcon,
      minusIcon,
      faqs: [
        {
          question: 'Travaillez-vous avec les régulateurs et opérateurs ?',
          answer:
            'Oui, selon le mandat, avec une méthodologie claire et une restitution exploitable.'
        },
        {
          question: 'Faites-vous de l’indoor ?',
          answer:
            'Oui, en complément du drive test si nécessaire.'
        },
        {
          question: 'Faites-vous du benchmarking ?',
          answer:
            'Oui, en mode benchmarking, selon le protocole défini.'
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
