<template>
  <section 
    ref="sectionRef"
    class="vision relative min-h-[250px] sm:min-h-[300px] lg:h-[356px] px-4 sm:px-8 lg:px-[179px] py-12 sm:py-16 lg:py-20 flex items-center justify-center opacity-0 translate-y-8 transition-all duration-700 ease-out"
    :class="{ 'animate-fade-in-up': isVisible }"
  >
    <div class="vision__overlay relative z-10 text-center flex flex-col gap-4 sm:gap-6 lg:gap-[25px] w-full max-w-5xl">
      <h2 class="vision__title text-[#F2DA46] font-['Be_Vietnam_Pro'] font-black text-[28px] sm:text-[32px] lg:text-[40px] leading-[100%] text-center capitalize">
        Vision 2026–2030
      </h2>
      <p class="vision__subtitle text-white font-['Be_Vietnam_Pro'] font-semibold text-[20px] sm:text-[24px] lg:text-[36px] leading-[128%] text-center capitalize m-0">
        Construire Une Autorité Reconnue Sur RNI/CEM, QoS, IoT Et
        Formations, Au Bénin Et Dans La Sous-Région
      </p>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

export default {
  name: "Vision",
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
.vision {
  background: url("/src/assets/images/b214b5b64726a34df1f9374b644b3b89c8ee5697.jpg") center/cover no-repeat;
}

.vision::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #030C5B;
  opacity: 0.80;
  z-index: 1;
}

.animate-fade-in-up {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
</style>
