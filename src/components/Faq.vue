<template>
  <section id="faq" ref="sectionRef" class="max-w-[95%] sm:max-w-[90%] md:max-w-[98%] lg:max-w-5xl mx-auto px-4 sm:px-5 md:px-6 lg:px-5 py-5 md:py-20  lg:py-20 ">
    <!-- Title -->
    <div
      :class="[
        'text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14 group transition-all duration-700 ease-out ',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
      ]"
    >
      <h2
        class="font-montserrat font-bold text-[24px] sm:text-[28px] md:text-[30px] lg:text-[32px] leading-[100%] tracking-[0%] text-center
               bg-gradient-to-r from-[#0C59C1] to-[#1C448A]
               bg-clip-text text-transparent"
      >
        FAQ
      </h2>

      <div
        class="w-[100px] sm:w-[120px] md:w-[140px] lg:w-[150px] h-[4px] sm:h-[5px] md:h-[5px] lg:h-[6px] bg-[#FFB700] rounded-[12px] mx-auto mt-2 sm:mt-2.5 md:mt-3 lg:mt-3
               transition-all duration-300 ease-out
               group-hover:w-[180px] sm:group-hover:w-[220px] md:group-hover:w-[260px] lg:group-hover:w-[300px]"
      ></div>
    </div>

    <!-- FAQ items -->
    <div
      v-for="(item, index) in faqs"
      :key="index"
      @click="toggle(index)"
      :style="{ transitionDelay: `${index * 150}ms` }"
      :class="[
        'mx-auto cursor-pointer transition-all duration-500 ease-out flex flex-col justify-center  rounded-[10px]',
        'backdrop-blur-[25px] shadow-[0px_5px_10px_2px_#8C888840] shadow-[inset_4px_4px_4px_0px_#FEFEFE40] mb-4 sm:mb-5 md:mb-6 lg:mb-6',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        activeIndex === index
          ? 'w-[95%] sm:w-[90%] md:w-[92%] lg:w-[980px] h-auto sm:h-[220px] md:h-[250px] lg:h-[290px] px-4 sm:px-5 md:px-6 lg:px-[40px] py-4 sm:py-5 md:py-6 lg:py-[35px] gap-3 sm:gap-4 md:gap-5 lg:gap-[20px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]'
          : 'w-[95%] sm:w-[90%] md:w-[92%] lg:w-[980px] h-[60px] sm:h-[65px] md:h-[68px] lg:h-[70px] px-4 sm:px-5 md:px-6 lg:px-[40px] py-3 sm:py-3.5 md:py-4 lg:py-[15px] gap-4 sm:gap-5 md:gap-6 lg:gap-[60px] bg-gradient-to-l from-[#0619C1] to-[#030C5B]'
      ]"
    >
      <!-- Question + icon -->
      <div class="flex items-center justify-between">
        <span
          class="w-[85%] sm:w-[88%] md:w-[90%] lg:w-[800px] text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[100%] tracking-[0%]
                 font-bevietnam font-medium text-white"
        >
          {{ item.question }}
        </span>

        <img
          :src="activeIndex === index ? minusIcon : plusIcon"
          alt="toggle faq"
          class="w-[18px] sm:w-[20px] md:w-[22px] lg:w-[23px] h-[18px] sm:h-[20px] md:h-[22px] lg:h-[23px] transition-transform duration-300"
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
          class="mt-2 w-[90%] sm:w-[92%] md:w-[94%] lg:w-[910px] text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] leading-[100%] tracking-[0%]
                 font-bevietnam font-medium text-white"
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
      isVisible: false,
      plusIcon,
      minusIcon,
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.isVisible = true
          observer.unobserve(this.$refs.sectionRef)
        }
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
