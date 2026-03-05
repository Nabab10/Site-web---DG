<template>
  <section class="">
    <h2 class="text-[32px] lg:text-[48px] font-be-vietnam font-bold text-[#030C5B] mb-8 lg:mb-12 text-start lg:text-left px-4">
      Nos formations
    </h2>
    <div class="relative w-full py-[50px] overflow-hidden flex justify-center">
      <!-- Image background avec opacity 20% -->
      <div class="absolute inset-0 bg-no-repeat bg-center bg-cover opacity-20 z-0" :style="{ backgroundImage: `url(${backgroundImage})` }"></div>
      
      <!-- Contenu au-dessus de l'image -->
      <div class="relative z-[1] w-full max-w-[1440px] h-full flex flex-col box-border items-center justify-center gap-10 xl:flex-row xl:justify-between xl:items-end xl:gap-0">
      <!-- Colonnes images -->
      <div class="w-full max-w-[532px] h-auto min-h-[300px] flex flex-col gap-5 opacity-100 transition-[gap] duration-300 ease-in-out xl:flex-row xl:h-[481px] xl:gap-5">
        <div class="relative flex-1 min-h-[200px] p-5 rounded-[20px] flex items-center justify-center bg-cover bg-center box-border overflow-hidden cursor-pointer transition-all duration-300 ease-in-out xl:flex-[0_0_161px] xl:h-[481px] xl:py-[22px] xl:px-[65px] xl:hover:flex-[0_0_374px] xl:hover:py-[111px] xl:hover:px-[75px] group" :style="{ backgroundImage: `url(${image1})` }">
          <!-- Overlay couleur légère -->
          <div class="absolute inset-0 bg-[#030c5b] opacity-[0.22] rounded-[20px] z-[1] transition-opacity duration-300 ease-in-out group-hover:opacity-[0.22] group-hover:bg-[#030c5b]"></div>
          
          <span class="w-[200px] h-auto rotate-90 origin-center font-['Inter',sans-serif] font-bold text-lg leading-[100%] text-white whitespace-nowrap z-[2] flex items-center justify-center transition-opacity duration-300 ease-in-out group-hover:opacity-0 xl:w-[341px] xl:text-[26px]">RNI &amp; CEM / EMF &amp; EM Compliance</span>
          <span class="absolute opacity-0 z-[2] font-['Inter',sans-serif] font-bold text-2xl leading-[100%] text-center w-[180px] h-auto flex items-center justify-center transition-opacity duration-300 ease-in-out text-white -translate-y-[50px] group-hover:opacity-100 xl:w-[224px] xl:text-[32px] xl:-translate-y-[100px]">RNI &amp; CEM / EMF &amp; EM Compliance</span>
          <router-link to="/formation1" class="absolute z-[2] bottom-5 left-1/2 -translate-x-1/2 py-3 px-[30px] rounded-[40px] bg-[#f0d630] text-[#1f1f1f] no-underline font-semibold opacity-0 pointer-events-none transition-opacity duration-300 ease-in-out -translate-y-[30px] group-hover:opacity-100 group-hover:pointer-events-auto xl:py-4 xl:px-10 xl:translate-x-[-60%] xl:translate-y-[-70px]">En savoir plus</router-link>
        </div>

        <div class="relative flex-1 min-h-[200px] p-5 rounded-[20px] flex items-center justify-center bg-cover bg-center box-border overflow-hidden cursor-pointer transition-all duration-300 ease-in-out xl:flex-[0_0_161px] xl:h-[481px] xl:py-[22px] xl:px-[65px] xl:hover:flex-[0_0_374px] xl:hover:py-[111px] xl:hover:px-[75px] group" :style="{ backgroundImage: `url(${image2})` }">
          <!-- Overlay couleur légère -->
          <div class="absolute inset-0 bg-[#030c5b] opacity-[0.22] rounded-[20px] z-[1] transition-opacity duration-300 ease-in-out group-hover:opacity-[0.22] group-hover:bg-[#030c5b]"></div>
          
          <span class="w-[200px] h-auto rotate-90 origin-center font-['Inter',sans-serif] font-bold text-lg leading-[100%] text-white whitespace-nowrap z-[2] flex items-center justify-center transition-opacity duration-300 ease-in-out group-hover:opacity-0 xl:w-[341px] xl:text-[26px]">Fibre optique / Fiber optics</span>
          <span class="absolute opacity-0 z-[2] font-['Inter',sans-serif] font-bold text-2xl leading-[100%] text-center w-[180px] h-auto flex items-center justify-center transition-opacity duration-300 ease-in-out text-white -translate-y-[50px] group-hover:opacity-100 xl:w-[224px] xl:text-[32px] xl:-translate-y-[100px]">Fibre optique / Fiber optics</span>
          <router-link to="/formation2" class="absolute z-[2] bottom-5 left-1/2 -translate-x-1/2 py-3 px-[30px] rounded-[40px] bg-[#f0d630] text-[#1f1f1f] no-underline font-semibold opacity-0 pointer-events-none transition-opacity duration-300 ease-in-out -translate-y-[30px] group-hover:opacity-100 group-hover:pointer-events-auto xl:py-4 xl:px-10 xl:translate-x-[-60%] xl:translate-y-[-70px]">En savoir plus</router-link>
        </div>
      </div>

      <!-- Contenu texte -->
      <div class="w-full max-w-[518px] h-auto px-5 flex flex-col gap-[15px] opacity-100 box-border text-center xl:w-[518px] xl:h-[278px] xl:pl-10 xl:text-left xl:-translate-y-[100px]">
        <h2 class="font-['Be_Vietnam_Pro',sans-serif] font-bold text-[28px] tracking-normal text-black leading-[110%] m-0 xl:text-[40px]">Trouvez la Formation<br />adaptée à votre profil</h2>

        <p class="font-['Inter',sans-serif] font-normal text-lg leading-[130%] tracking-normal text-black m-0 xl:text-[22px]">
          Former aujourd'hui, sécuriser demain<br />
          Nous ajustons nos réponses à chaque typologie d'entreprise.
        </p>

        <p class="font-['Inter',sans-serif] font-normal text-lg leading-[130%] tracking-normal text-black m-0 xl:text-[22px]">
          Parcours réseaux (Cisco) et fibre optique, orientés terrain,
          avec programmes et TP.
        </p>
      </div>
      </div>
    </div>
  </section>
</template>

<script>
import backgroundImage from '@/assets/images/Home/b28defaa0793ab61b1759b3dc576b333df5e305f.webp'
import image1 from '@/assets/images/193221f69218faf2aa0058a01dcd41e7c86a2997.jpg'
import image2 from '@/assets/images/Home/58e3dd9c630c83cdc9055a32af36d68784d2b6cc.webp'

export default {
  name: "Filiere",
  data() {
    return {
      backgroundImage,
      image1,
      image2
    }
  }
};
</script>
