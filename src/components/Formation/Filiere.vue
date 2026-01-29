<template>
  <section class="w-full bg-white mx-auto flex">
    <!-- Bloc 1 -->
    <div
      class="filiere-block filiere-1 group relative w-[720px] h-[340px] bg-site
             pt-[64px] pr-[61px] pb-[64px] pl-[61px]
             text-center overflow-hidden transition-all duration-300"
    >
      <!-- Overlay -->
      <div
        class="absolute inset-0  opacity-0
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

        <button class="en-savoir-plus-btn opacity-0 translate-y-4
               group-hover:opacity-100 group-hover:translate-y-0
               mt-8">
  <span class="en-savoir-plus-text">En savoir plus</span>
  <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="en-savoir-plus-icon" />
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
        class="absolute inset-0 opacity-0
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

        <button class="en-savoir-plus-btn opacity-0 translate-y-4
               group-hover:opacity-100 group-hover:translate-y-0
               mt-8">
  <span class="en-savoir-plus-text">En savoir plus</span>
  <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="en-savoir-plus-icon" />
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
  position: relative;
}

/* Teinte couleur permanente */
.filiere-block::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #030C5B38; /* teinte légère */
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 1;
}

/* La teinte apparaît avec l’image */
.filiere-block:hover::before {
  opacity: 1;
}

.en-savoir-plus-btn {
  width: 180px; /* taille initiale */
  height: 48px;
  padding: 10px 20px;
  border-radius: 50px;
  background: #F2DA46;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
}

.en-savoir-plus-text {
  font-family: Montserrat;
  font-weight: 500;
  font-size: 16px;
  line-height: 100%;
  color: #030C5B;
  transition: color 0.3s ease;
}

.en-savoir-plus-icon {
  width: 12px;
  height: 12px;
  opacity: 0;
  transform: translateX(-5px);
  transition: all 0.3s ease;
}

.en-savoir-plus-btn:hover {
  width: 200px; /* augmente légèrement la largeur */
  background: #F2DA46;
}

.en-savoir-plus-btn:hover .en-savoir-plus-text {
  color: #030C5B;
}

.en-savoir-plus-btn:hover .en-savoir-plus-icon {
  opacity: 1;
  transform: translateX(0);
}


/* Images au hover */
.filiere-1:hover {
  background-image: url("@/assets/Formations/664f611826cd0eb532148b83b3722c034bc6608b.jpg");
}

.filiere-2:hover {
  background-image: url("@/assets/Formations/08b11ff1debf2306631bd0926d84d9c9d3ea2507.jpg");
}

</style>
