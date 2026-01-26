<template>
  <section 
    ref="sectionRef"
    class="flex flex-col lg:flex-row w-full opacity-0 translate-y-8 transition-all duration-700 ease-out"
    :class="{ 'animate-fade-in-up': isVisible }"
  >
    <div class="w-full lg:w-1/2 overflow-hidden bg-white">
      <img
        class="w-full h-[300px] sm:h-[400px] lg:h-[655px] object-cover lg:rounded-br-[150px] transition-transform duration-700 hover:scale-105"
        src="/src/assets/images/7c67d0aa3754fbf71834e2d3b74bfd898a2cc884.jpg"
        alt="Horizon image"
      />
    </div>

    <div class="w-full lg:w-1/2 bg-white flex flex-col justify-center px-4 sm:px-8 lg:px-20 py-8 lg:py-0">
      <h1 class="text-[#0a1a62] mb-5 lg:mb-5 font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[230%]">
        A l'horizon 2030 :
      </h1>

      <ul class="text-black list-disc pl-6 sm:pl-8 lg:pl-[30px] space-y-3 lg:space-y-4 font-normal text-[18px] sm:text-[20px] lg:text-[24px] leading-[140%] w-full lg:w-[450px]">
        <li>
          Afficher les agréments ARCEP et MTFP sur le site web de DELCOM GROUP,
          et les pages LinkedIn/Facebook/Instagram pour plus de visibilité.
        </li>
        <li>
          Créer une médiathèque avec Flickr pour DELCOM GROUP
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

export default {
  name: "Horizon",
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
      handleScroll();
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
