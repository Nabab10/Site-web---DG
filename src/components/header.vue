<template>
  <div class="bg-site w-full">
    <!-- Header -->
    <header class="relative flex justify-center items-start h-screen overflow-hidden pt-[30px] px-[50px]">

      <!-- Conteneur vidéo avec overlay -->
      <div class="relative w-[1540px] h-[636px] rounded-[50px] overflow-hidden">
        <video autoplay loop muted class="w-full h-full object-cover">
          <source src="@/assets/videos/ITSupportSpecialist.mp4" type="video/mp4" />
          Votre navigateur ne supporte pas la balise vidéo.
        </video>

        <!-- Overlay dégradé semi-transparent -->
        <div class="absolute inset-0 bg-gradient-to-b from-[rgba(3,12,91,0.2)] to-[rgba(5,19,145,0.2)] rounded-[50px]"></div>
      </div>

      <!-- Contenu texte overlay -->
      <div class="absolute inset-0 z-10 flex flex-col items-center justify-start pt-12">

        <!-- Navbar -->
        <div
        class="
            w-[1240px]
            h-[84px]
            pl-[40px] pr-[40px]
            px-[20px]
           
            py-[20px]
            flex
            items-center
            justify-between
            rounded-[100px]
            bg-white/30
            backdrop-blur-[20px]
            opacity-100
            mb-16
            navbar-glass
        "
        >

          <img
  src="@/assets/images/LOGO-Delcom.png"
  alt="Logo Delcom Group"
  class="w-[171px] h-[44px] object-contain"
/>


          <nav
  class="
    w-[1019px]
    h-[40px]
    flex
    items-center
    justify-end
    gap-[20px]
    opacity-100
  "
>

  <div
    class="
      w-[520px]
      h-[40px]
      px-[40px]
      py-[10px]
      flex
      items-center
      justify-between
      gap-[35px]
      rounded-[50px]
      opacity-100
    "
  >
    <a
  href="#"
  class="w-[59px] h-[20px] flex items-center justify-center gap-[10px] text-white font-be-vietnam font-normal hover:HoverA1 transition"
>
  Accueil
</a>
    <a href="#" class="w-[141px] h-[20px] flex items-center justify-center gap-[10px] text-white font-be-vietnam font-normal hover:HoverA1 transition">
      Qui sommes-nous
    </a>
    <a href="#" class="w-[99px] h-[20px] flex items-center justify-center gap-[10px] text-white font-be-vietnam font-normal hover:HoverA1 transition">
      Nos services
    </a>
    <a href="#" class="w-[36px] h-[20px] flex items-center justify-center gap-[10px] text-white font-be-vietnam font-normal hover:HoverA1 transition">
      Blog
    </a>
  </div>

  <a
  href="#"
  class="
    w-[153px]
    h-[38px]
    flex
    items-center
    justify-center
    rounded-[50px]
    bg-white
    transition-colors
    duration-300
    hover:bg-[#F2DA46]
  "
>
  <span
    class="
      w-[113px]
      h-[18px]
      text-[#030C5BBF]
      font-be-vietnam
      font-normal
      text-[14px]
      leading-[18px]
      text-center
      hover:text-white
    "
  >
    Contactez-nous
  </span>
</a>



</nav>

        </div>

        <!-- Contenu principal -->
        <!-- Contenu principal -->
<div
  class="
    w-[1240px]
    h-[379px]
    px-[30px]
    pr-[20px]
    flex
    flex-col
    gap-[24px]
    opacity-100
    max-w-full
  "
>
  <h1
  class="
    w-[815px]
    h-[180px]
    text-[55px]
    leading-[60px]
    tracking-[0]
    font-langar
    font-normal
    text-white
    opacity-100
  "
>
  Des <span class="text-yellow-400">solutions</span> technologiques complètes
  pour connecter, sécuriser et former
</h1>

  <p
  class="
    w-[597px]
    h-[100px]
    text-[20px]
    leading-[20px]
    tracking-[0]
    font-be-vietnam
    font-normal
    text-white
    opacity-100
  "
>
  <span class="font-bold">DELCOM Group</span> est une entreprise spécialisée dans les mesures et audits des
  rayonnements électromagnétiques non ionisants, réseaux informatiques et de
  télécommunications, le déploiement de la fibre optique, ainsi que la
  formation pratique aux métiers du numérique.
</p>


  <div>
  <button
    class="
      w-[180px] h-[51px]
      py-[10px] px-[20px]
      gap-[10px]
      rounded-[50px]
      bg-[#F2DA46]
      flex items-center justify-center
      transition
      duration-300
      hover:bg-yellow-500
    "
  >
    <span
      class="
        w-[106px] h-[20px]
        font-be-vietnam font-normal
        text-[16px] leading-[20px]
        text-[#030C5BBF]
      "
    >
      En savoir plus
    </span>
  </button>
</div>

</div>

      </div>
    </header>

  </div>

  <section class="bg-gray-50 py-16">
    <div class="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
      
      <!-- Bloc 1 -->
      <div class="flex flex-col items-center gap-4">
        <div class="bg-white p-6 rounded-2xl shadow-lg">
          <img src="@/assets/images/idea_841641.png" alt="Comprendre" class="w-16 h-16 mx-auto"/>
        </div>
        <h3 class="mt-4 text-lg font-bold text-[#0D1C62]">Comprendre</h3>
        <p class="text-gray-600 text-sm mt-2">
          L’impact des ondes électromagnétiques sur l’organisme humain
        </p>
      </div>

      <!-- Bloc 2 -->
      <div class="flex flex-col items-center gap-4">
        <div class="bg-white p-6 rounded-2xl shadow-lg">
          <img src="@/assets/images/growth_11340364.png" alt="Prendre connaissance" class="w-16 h-16 mx-auto"/>
        </div>
        <h3 class="mt-4 text-lg font-bold text-[#0D1C62]">Prendre connaissance</h3>
        <p class="text-gray-600 text-sm mt-2">
          Des valeurs limites d’exposition établies au Bénin
        </p>
      </div>

      <!-- Bloc 3 -->
      <div class="flex flex-col items-center gap-4">
        <div class="bg-white p-6 rounded-2xl shadow-lg">
          <img src="@/assets/images/technology_13537590.png" alt="Réaliser des mesures" class="w-16 h-16 mx-auto"/>
        </div>
        <h3 class="mt-4 text-lg font-bold text-[#F2DA46]">Réaliser des mesures</h3>
        <p class="text-gray-600 text-sm mt-2">
          D’ondes électromagnétiques
        </p>
      </div>

    </div>
  </section>
</template>

<script setup>
// Pas de logique spécifique pour l'instant
</script>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap');

.font-be-vietnam {
  font-family: 'Be Vietnam Pro', sans-serif;
}
/* Import de la font Langar */
@import url('https://fonts.googleapis.com/css2?family=Langar&display=swap');

.font-langar {
  font-family: 'Langar', cursive;
  font-weight: 400;
  font-style: normal;
}
.navbar-glass {
  box-shadow:
    inset 2px 2px 2px rgba(3, 12, 91, 0.12),
    0px 0px 5px rgba(134, 133, 133, 0.25),
    0px 4px 4px rgba(0, 0, 0, 0.25);
}


/* Background global du site */
.bg-site {
  background-color: #F6F7FF;
  opacity: 1;
}
</style>
