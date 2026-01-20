<template class="relative bg-[#F6F7FF] overflow-hidden mt-[20px] px-4 lg:px-[12%] py-[30px] mx-auto max-w-[1440px]">
    <div class="max-w-full lg:max-w-[1240px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-[30px] px-4 lg:px-12">
      <!-- Texte à gauche -->
      <div class="w-full lg:w-[670px] flex flex-col gap-4 lg:gap-[30px] text-center lg:text-left">
        <div class="w-full">
          <p class="font-be-vietnam font-normal text-[18px] lg:text-[24px] leading-[120%] text-[#000000]">
            Cabinet d'expertise télécom et centre de formation agréé. Nous accompagnons les institutions, opérateurs et entreprises avec une approche terrain et des livrables exploitables.
          </p>

          <p class="font-be-vietnam font-normal text-[18px] lg:text-[24px] leading-[120%] text-[#000000] mt-4 lg:mt-6">
            Depuis 2020, <span class="font-bold">DELCOM Group</span> s'active dans le domaine des mesures des rayonnements non ionisants. Plus qu'un prestataire de service, nous nous attachons à tisser une relation de confiance avec nos clients.
          </p>
        </div>

        <!-- Bouton -->
        <div class="flex justify-center lg:justify-start">
          <button class="savoir-btn flex items-center justify-center gap-[10px] w-[160px] lg:w-[180px] mx-auto lg:mx-0">
            <span class="savoir-text text-[14px] lg:text-[16px]">En savoir plus</span>
            <img src="@/assets/images/maki_arrow.png" class="savoir-icon block w-[12px] h-[12px] lg:w-[15px] lg:h-[15px]" />
          </button>
        </div>
      </div>

      <!-- Image à droite -->
      <div class="relative w-full lg:w-[400px] flex-shrink-0 mt-8 lg:mt-0">
        <img src="@/assets/images/jeune-femme-afro-americaine-portant-un-casque-d-architecte-sur-fond-jaune copie 1.png" alt="Expert terrain" class="block w-full max-w-[300px] lg:max-w-[400px] mx-auto object-contain" />
      </div>
    </div>

    <!-- Background réseau léger -->
    <div class="absolute inset-0 opacity-10 pointer-events-none">
      <img src="@/assets/images/b28defaa0793ab61b1759b3dc576b333df5e305f.png" class="w-full h-full object-cover" alt="" />
    </div>
  </template>

