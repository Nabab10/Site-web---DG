<template>
  <section 
    ref="sectionRef"
    class="flex flex-col lg:flex-row items-start lg:items-stretch justify-between gap-8 lg:gap-[50px] opacity-0 translate-y-8 transition-all duration-700 ease-out"
    :class="{ 'animate-fade-in-up': isVisible }"
  >
    <div class="w-full lg:w-[467px] lg:mt-[120px]">
      <h2 class="font-['Albert_Sans'] font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[110%] tracking-[0.5px] text-[#0a1b6c] mb-6 lg:mb-[30px]">
        QUI SOMMES NOUS ?
      </h2>

      <p class="font-['Albert_Sans'] font-medium text-[18px] sm:text-[20px] lg:text-[24px] leading-[130%] tracking-[0.2px] text-[#111111] mb-6 lg:mb-[35px]">
        Cabinet d'expertise télécom et centre de formation agréé. Nous accompagnons les institutions, opérateurs et entreprises avec une approche terrain et des livrables exploitables.
      </p>

      <p class="font-['Albert_Sans'] font-medium text-[18px] sm:text-[20px] lg:text-[24px] leading-[130%] tracking-[0.2px] text-[#111111]">
        Depuis 2020, <strong>DELCOM Group</strong> s'active dans le domaine des mesures des rayonnements non ionisants. Plus qu'un prestataire de service, nous nous attachons à tisser une relation de confiance avec nos clients.
      </p>
    </div>

    <div class="w-full lg:w-[743px] h-[320px] sm:h-[420px] lg:h-[655px] overflow-hidden">
      <img 
        src="/src/assets/images/62ca323dc4b9fdc6e0ea1cd16eb2e2b52186d381.jpg" 
        alt="Equipe" 
        class="w-full h-full object-cover lg:rounded-bl-[150px] transition-transform duration-700 hover:scale-105" 
      />
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

export default {
  name: "About",
  setup() {
    const sectionRef = ref(null);
    const isVisible = ref(false);

    const handleScroll = () => {
      if (!sectionRef.value) return;
      
      const rect = sectionRef.value.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      
      if (rect.top < windowHeight * 0.8 && rect.bottom > 0) {
        isVisible.value = true;
      }
    };

    onMounted(() => {
      window.addEventListener('scroll', handleScroll);
      handleScroll(); // Vérifier au montage
    });

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', handleScroll);
    });

    return {
      sectionRef,
      isVisible
    };
  }
};
</script>

<style scoped>
.animate-fade-in-up {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
</style>
