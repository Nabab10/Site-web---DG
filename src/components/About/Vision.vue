<template>
  <section
    ref="section"
    class="vision-section w-full h-[356px] bg-center bg-cover bg-no-repeat relative flex items-center justify-center px-[179px] py-[80px]"
    style="background-image: url('/src/assets/images/b214b5b64726a34df1f9374b644b3b89c8ee5697.jpg');"
  >
    <!-- Overlay -->
    <div class="absolute inset-0 bg-[#030C5B] opacity-80 z-10"></div>

    <!-- Contenu -->
    <div class="relative z-20 text-center flex flex-col gap-[20px] max-w-full w-full">
      <h2
        class="vision-title text-[#F2DA46] font-['Be_Vietnam_Pro'] font-black text-[40px] leading-none tracking-tight"
      >
        Vision 2026–2030
      </h2>

      <p
        class="vision-text text-white font-['Be_Vietnam_Pro'] font-semibold text-[36px] leading-[1.28] m-0"
      >
        Construire Une Autorité Reconnue Sur RNI/CEM, QoS, IoT Et Formations,
        Au Bénin Et Dans La Sous-Région
        <br class="hidden lg:block" />
      </p>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

export default {
  name: "Vision",
  mounted() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(this.$refs.section);
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600;900&display=swap");

/* États initiaux */
.vision-title {
  opacity: 0;
  transform: translateY(-40px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

.vision-text {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.9s ease-out, transform 0.9s ease-out;
}

/* Quand visible */
.vision-section.is-visible .vision-title,
.vision-section.is-visible .vision-text {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive */
@media (max-width: 1023px) {
  .vision-section {
    padding: 30px 20px !important;
    height: auto !important;
    min-height: 350px;
  }

  .vision-title {
    font-size: 28px !important;
  }

  .vision-text {
    font-size: 20px !important;
    line-height: 1.35;
  }
}
</style>
