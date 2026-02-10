<template>
  <section class="mx-auto bg-site w-full px-4 sm:px-6 md:px-8 lg:px-[80px] py-10 sm:py-12 md:py-16 lg:py-[80px]">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-[22px]">

      <!-- Bloc texte -->
      <div
        class="flex flex-col text-white rounded-[20px] p-4 sm:p-5 md:p-6 lg:p-[33px] w-full lg:w-[529px] h-auto lg:h-[542px] bg-gradient-to-r from-[#0C59C1] to-[#0619C1]"
        data-aos="fade-right"
      >
        <h2
          class="font-montserrat font-bold text-xl sm:text-2xl md:text-2xl lg:text-[32px] leading-tight lg:leading-[112%] tracking-[0%] w-full lg:w-[463px] lg:h-[108px]"
        >
          Maîtrise des perturbations <br class="hidden sm:block" />
          électromagnétiques
            (conception → conformité → exploitation)
        </h2>

        <div class="w-full lg:w-[463px] mt-4 sm:mt-5">
          <p class="text-base sm:text-lg md:text-xl lg:text-[24px] leading-snug lg:leading-[171%] text-white mt-4 sm:mt-5">
            Des solutions mesurables pour garantir la fiabilité, la conformité et la performance des systèmes.
          </p>

          <p class="text-base sm:text-lg md:text-xl lg:text-[24px] leading-snug lg:leading-[171%] text-white mt-4 sm:mt-5">
            Conception, tests et accompagnement en compatibilité électromagnétique :
analyses de risques CEM, pré-qualification, etc.
          </p>

          <!-- Bouton collé au texte -->
          <div class="mt-4 sm:mt-6">
            <button
              class="relative inline-flex items-center justify-between w-[200px] sm:w-[220px] lg:w-[240px] h-[48px] sm:h-[52px] lg:h-[56px] px-6 rounded-[50px] bg-[#F2DA46] overflow-hidden transition-all duration-300 hover:w-[210px] sm:hover:w-[230px] lg:hover:w-[250px] group shadow-lg"
            >
              <span class="font-bevietnam font-normal text-[14px] sm:text-[15px] lg:text-[16px] text-[#030C5BBF] transition-colors duration-300 group-hover:text-[#030C5B]">
                Décrire mon besoin
              </span>

              <!-- Flèche positionnée à droite du texte -->
              <span class="absolute right-6 flex items-center justify-center w-6 h-6">
                <img
                  src="@/assets/images/maki_arrow.png"
                  alt="Arrow"
                  class="w-3 h-3 sm:w-[12px] sm:h-[12px] opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                />
              </span>

              <!-- Glow -->
              <span class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
          </div>
        </div>
      </div>

      <!-- Bloc image -->
      <div
        class="w-full lg:w-[529px] h-[300px] sm:h-[350px] md:h-[400px] lg:h-[542px] rounded-[20px] overflow-hidden"
        data-aos="zoom-in"
      >
        <img
          src="@/assets/images/Expertise/6ab586cd3e62adc11b0bd8e0829a29e81a252b41.webp"
          alt="Projets IoT appliqués"
          class="w-full h-full object-cover rounded-[20px] transition-transform duration-700 hover:scale-105"
        />
      </div>

    </div>
  </section>
</template>

<script setup>
</script>
