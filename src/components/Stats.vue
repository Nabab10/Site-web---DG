<template>
  <!-- SECTION STATS -->
  <section
    class="relative w-full min-h-[300px] md:min-h-[356px] overflow-hidden flex flex-col items-center justify-center py-10 md:py-20 px-4 md:px-44"
    style="gap: 20px; opacity: 1;"
  >
    <!-- Background réseau -->
    <img
      src="/src/assets/images/7051fb991436a5681e0813e7c34c5f30853bbd5e.gif"
      alt="Background réseau"
      class="absolute inset-0 w-full h-full object-cover"
    />

    <!-- Texte au-dessus -->
    <div
      class="absolute top-4 md:top-5 left-1/2 -translate-x-1/2 z-10 w-full md:w-[562px] text-2xl md:text-[40px] font-bold text-white text-center"
      style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%; opacity: 1;"
    >
      Agréé ARCEP • Agréé MTFP
    </div>

    <!-- Contenu central -->
    <div
      class="relative z-10 flex flex-col md:flex-row items-center justify-center w-full md:w-[1091px] gap-8 md:gap-20"
    >
      <!-- Stat 1 -->
      <div
        class="flex flex-col items-center justify-center w-[200px] md:w-[242px] h-auto md:h-[120px] p-2 md:p-4"
      >
        <span
          class="text-center w-[120px] md:w-[161px] text-4xl md:text-6xl font-extrabold text-white"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          +150
        </span>
        <p
          class="text-center w-[180px] md:w-[222px] text-lg md:text-2xl font-normal text-white mt-1 md:mt-2"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          Personnes formées
        </p>
      </div>

      <!-- Stat 2 -->
      <div
        class="flex flex-col items-center justify-center w-[200px] md:w-[242px] h-auto md:h-[120px] p-2 md:p-4"
      >
        <span
          class="text-center w-[120px] md:w-[161px] text-4xl md:text-6xl font-extrabold text-white"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          +45
        </span>
        <p
          class="text-center w-[180px] md:w-[222px] text-lg md:text-2xl font-normal text-white mt-1 md:mt-2"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          Marchés exécutés
        </p>
      </div>

      <!-- Stat 3 -->
      <div
        class="flex flex-col items-center justify-center w-[200px] md:w-[242px] h-auto md:h-[120px] p-2 md:p-4"
      >
        <span
          class="text-center w-[120px] md:w-[161px] text-4xl md:text-6xl font-extrabold text-white"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          +10
        </span>
        <p
          class="text-center w-[180px] md:w-[222px] text-lg md:text-2xl font-normal text-white mt-1 md:mt-2"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          Partenaires
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
// Section statique, aucun script nécessaire
</script>

<style scoped>
/* Police personnalisée (à ajouter dans votre projet) */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700;800&display=swap');

/* Style pour les écrans PC (largeur ≥ 1440px) */
@media (min-width: 1440px) {
  section {
    width: 1440px !important;
    padding: 80px 179px !important;
  }
}
</style>
