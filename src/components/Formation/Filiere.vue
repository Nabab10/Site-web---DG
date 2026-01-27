<template>
  <section class="w-full bg-site mx-auto flex">
    <!-- Bloc 1 -->
    <div
      class="filiere-block filiere-1 group relative w-[720px] h-[340px] bg-site
             pt-[64px] pr-[61px] pb-[64px] pl-[61px]
             text-center overflow-hidden transition-all duration-300"
    >
      <!-- Overlay -->
      <div
        class="absolute inset-0 bg-black/60 opacity-0
               group-hover:opacity-100 transition-opacity duration-300 z-0"
      ></div>

      <!-- Numéro -->
      <span
        class="absolute top-[10px] left-1/2 -translate-x-1/2
               text-[160px] font-bold leading-none
               text-[#d9dbe7] group-hover:text-white/20
               transition-colors duration-300 z-10"
      >
        1
      </span>

      <!-- Contenu -->
      <div class="relative z-20 flex flex-col items-center gap-6">
        <h2
          class="font-montserrat font-bold
                 text-[28px] leading-[100%]
                 text-[#030C5B] group-hover:text-white
                 transition-colors duration-300"
        >
          Formations Réseaux &amp; Cybersécurité<br />
          (Cisco NetAcad)
        </h2>

        <button
          class="opacity-0 translate-y-4
                 group-hover:opacity-100 group-hover:translate-y-0
                 transition-all duration-300
                 bg-yellow-400 text-black font-semibold
                 px-6 py-2 rounded-full"
        >
          En savoir plus
        </button>
      </div>
    </div>

    <!-- Bloc 2 -->
    <div
      class="filiere-block filiere-2 group relative w-[720px] h-[340px] bg-site
             pt-[64px] pr-[61px] pb-[64px] pl-[61px]
             text-center overflow-hidden transition-all duration-300"
    >
      <!-- Overlay -->
      <div
        class="absolute inset-0 bg-black/60 opacity-0
               group-hover:opacity-100 transition-opacity duration-300 z-0"
      ></div>

      <!-- Numéro -->
      <span
        class="absolute top-[10px] left-1/2 -translate-x-1/2
               text-[160px] font-bold leading-none
               text-[#d9dbe7] group-hover:text-white/20
               transition-colors duration-300 z-10"
      >
        2
      </span>

      <!-- Contenu -->
      <div class="relative z-20 flex flex-col items-center gap-6">
        <h2
          class="font-montserrat font-bold
                 text-[28px] leading-[100%]
                 text-[#030C5B] group-hover:text-white
                 transition-colors duration-300"
        >
          Formation Fibre optique<br />
          (théorie + pratique)
        </h2>

        <button
          class="opacity-0 translate-y-4
                 group-hover:opacity-100 group-hover:translate-y-0
                 transition-all duration-300
                 bg-yellow-400 text-black font-semibold
                 px-6 py-2 rounded-full"
        >
          En savoir plus
        </button>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Filiere",
};
</script>

<style scoped>
/* Base commune */
.filiere-block {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* Images appelées UNIQUEMENT au hover */
.filiere-1:hover {
  background-image: url("@/assets/Formations/664f611826cd0eb532148b83b3722c034bc6608b.jpg");
}

.filiere-2:hover {
  background-image: url("@/assets/Formations/08b11ff1debf2306631bd0926d84d9c9d3ea2507.jpg");
}
</style>
