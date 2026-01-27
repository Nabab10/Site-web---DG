<template>
  <section class="max-w-5xl mx-auto px-5 py-20 bg-site">
    <!-- Title -->
    <div class="text-center mb-14 group">
      <h2
        class="font-montserrat font-bold text-[32px] leading-[100%] tracking-[0%] text-center
               bg-gradient-to-r from-[#0C59C1] to-[#1C448A]
               bg-clip-text text-transparent"
      >
        FAQ
      </h2>

      <div
        class="w-[150px] h-[6px] bg-[#FFB700] rounded-[12px] mx-auto mt-3
               transition-all duration-300 ease-out
               group-hover:w-[260px]"
      ></div>
    </div>

    <!-- FAQ items -->
    <div
      v-for="(item, index) in faqs"
      :key="index"
      @click="toggle(index)"
      :class="[
        'mx-auto cursor-pointer transition-all duration-300',
        activeIndex === index
          ? 'w-[980px] h-[158px] px-[40px] py-[35px] gap-[20px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]'
          : 'w-[980px] h-[70px] px-[40px] py-[15px] gap-[60px] bg-gradient-to-l from-[#0619C1] to-[#030C5B]'
      ]"
      class="flex flex-col justify-center rounded-[10px]
             backdrop-blur-[25px]
             shadow-[0px_5px_10px_2px_#8C888840]
             shadow-[inset_4px_4px_4px_0px_#FEFEFE40]
             mb-6"
    >
      <!-- Question + icon -->
      <div class="flex items-center justify-between">
        <span
          class="w-[800px] h-[35px]
                 font-bevietnam font-medium
                 text-[28px] leading-[100%] tracking-[0%]
                 text-white"
        >
          {{ item.question }}
        </span>

        <img
          :src="activeIndex === index ? minusIcon : plusIcon"
          alt="toggle faq"
          class="w-23 h-23 transition-transform duration-300"
          :class="activeIndex === index ? 'rotate-180' : 'rotate-0'"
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
          class="mt-4 w-[910px] h-[28px]
                 font-bevietnam font-medium
                 text-[22px] leading-[100%] tracking-[0%]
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
  name: 'Faq',
  data() {
    return {
      activeIndex: null,
      plusIcon,
      minusIcon,
      faqs: [
        {
          question: 'Sur quels types de sites intervenez-vous ?',
          answer:
            ' Sites radio, bâtiments, environnements sensibles, sites industriels.'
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
  methods: {
    toggle(index) {
      this.activeIndex = this.activeIndex === index ? null : index
    }
  }
}
</script>
