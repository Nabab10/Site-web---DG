<template>
  <section class="max-w-5xl mx-auto px-5 py-20 bg-white">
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
               group-hover:w-[300px]"
      ></div>
    </div>

    <!-- FAQ items -->
    <div
      v-for="(item, index) in faqs"
      :key="index"
      @click="toggle(index)"
      :class="[
        'mx-auto cursor-pointer transition-all duration-300 flex flex-col justify-center rounded-[10px] backdrop-blur-[25px] shadow-[0px_5px_10px_2px_#8C888840] shadow-[inset_4px_4px_4px_0px_#FEFEFE40] mb-6',
        activeIndex === index
          ? 'w-[980px] h-[290px] px-[40px] py-[35px] gap-[20px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]'
          : 'w-[980px] h-[70px] px-[40px] py-[15px] gap-[60px] bg-gradient-to-l from-[#0619C1] to-[#030C5B]'
      ]"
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
  class="mt-2 w-[910px] 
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
          question: "Qu'est-ce que la formation en CCNA ?",
          answer:
            "La formation CCNA (Cisco Certified Network Associate) est une certification reconnue internationalement qui valide vos compétences en réseaux informatiques. Elle couvre les fondamentaux du routage, de la commutation, et de la sécurité des réseaux. La formation se compose de 3 modules (CCNA1, CCNA2 et CCNA3) d'une durée de 70h chacun, soit 210h au total."
        },
        {
          question: "Qu'est-ce que la formation en CyberOps ?",
          answer:
            "La formation CyberOps (Cisco Certified CyberOps Associate) est une certification reconnue internationalement qui valide vos compétences en cybersécurité opérationnelle. Elle couvre les fondamentaux de la sécurité des réseaux, l'analyse des menaces, la détection des incidents de sécurité, et la réponse aux incidents. Cette formation vous prépare à devenir un analyste en cybersécurité capable de protéger les infrastructures réseau contre les cyberattaques."
        },
        {
          question: "Quel est le niveau requis pour suivre cette formation ?",
          answer:
            "Les formations CCNA et CyberOps sont accessibles à tous les niveaux, du Bac au Bac + 5. Aucune connaissance préalable en réseaux ou en cybersécurité n'est requise, mais une motivation et un engagement sérieux sont essentiels pour réussir."
        },
        {
          question: "Combien de temps dure la formation ?",
          answer:
            "Pour la formation CCNA, la formation complète de chacun des 3 modules (CCNA1, CCNA2 et CCNA3) dure 70h, soit 210h en moyenne pour l'ensemble. Pour la formation CyberOps, la durée varie selon le format choisi."
        },
        {
          question: "La certification est-elle incluse dans la formation ?",
          answer:
            "Non, à la fin de chaque module de CCNA, une certification académique est délivrée par Cisco. Pour la certification professionnelle dont l'examen se passe dans un centre agréé, la préparation à l'examen n'est pas incluse dans notre formation."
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
