<template>
  <footer
    class="w-full text-white"
    style="border-top-left-radius: 50px; border-top-right-radius: 50px; background: linear-gradient(180deg, #0619C1 0%, #030C5B 100%);"
  >
    <div class="w-full max-w-[1490px] mx-auto px-5 md:px-40 py-14 md:py-[59px]">
      <div class="flex flex-col md:flex-row justify-between gap-8 md:gap-[30px] w-full md:w-[1040px] h-auto md:h-[408px] opacity-100">
        <!-- Section Entreprise -->
        <div class="flex flex-col w-full md:w-[340px] gap-6 md:gap-[25px]">
          <div class="flex items-center">
            <img
              src="@/assets/images/image 1.png"
              alt="Delcom Logo"
              class="w-[230px] h-[61px]"
            />
          </div>

          <p class="text-[16px] leading-[20px] font-normal">
            DELCOM est une entreprise spécialisée dans les domaines des réseaux informatiques et de télécommunications, la formation pratique, ainsi que les mesures d'expositions aux ondes électromagnétiques.
          </p>

          <div class="flex gap-4 mt-4">
            <!-- Réseaux sociaux -->
            <a href="https://www.facebook.com/delcomBj/?locale=fr_FR" class="w-[35px] h-[35px]">
              <img src="@/assets/images/Group.png" alt="Facebook" class="w-full h-full" />
            </a>
            <a href="https://www.instagram.com/delcomgroup/" class="w-[35px] h-[35px]">
              <img src="@/assets/images/Group (1).png" alt="Instagram" class="w-full h-full" />
            </a>
            <a href="https://www.linkedin.com/company/delcomgroup/" class="w-[35px] h-[35px]">
              <img src="@/assets/images/Group (2).png" alt="LinkedIn" class="w-full h-full" />
            </a>
            <a href="https://www.youtube.com/@delcomgroup2257" class="w-[35px] h-[35px]">
              <img src="@/assets/images/Group (3).png" alt="YouTube" class="w-full h-full" />
            </a>
          </div>
        </div>

        <!-- Liens utiles -->
        <div class="w-full md:w-[340px] h-auto md:h-[408px] gap-[13px] opacity-100 flex flex-col">
          <h3 class="text-[#F2DA46] font-bold text-[18px]">Liens Utiles</h3>

          <a href="#" class="hover:text-yellow-400">A propos</a>
          <a href="#" class="hover:text-yellow-400">Notre expertise</a>
          <a href="#" class="hover:text-yellow-400">Formations</a>
          <a href="#" class="hover:text-yellow-400">Ressources</a>
          <a href="#" class="hover:text-yellow-400">Références</a>

          <div class="flex flex-col w-full gap-4 mt-6">
            <h3 class="text-yellow-400 font-bold text-[18px]">Adresse</h3>
            <p class="text-[16px] leading-[20px]">
              Ouédo, Cité Béthel GCITT, Villa 24k, Abomey-Calavi
            </p>
            <p class="text-[16px] leading-[20px]">
              02 BP 1381 Cotonou, BENIN<br/>infos@delcom-tech.com
            </p>
            <p class="text-[16px] leading-[20px]">
              Tel : +229 9113 4880
            </p>
          </div>
        </div>

        <!-- Section Formulaire -->
        <div
          class="from-blue-800 to-blue-950 p-6 rounded-xl w-full md:w-[340px] h-auto md:h-[332px] gap-5 md:gap-[20px] opacity-1 flex flex-col justify-between"
        >
          <h2
            class="font-bold w-full md:w-[340px] h-[23px] opacity-1"
            style="font-family: 'Be Vietnam Pro', sans-serif; font-weight: 700; font-size: 18px; line-height: 100%; letter-spacing: 0%; color: #F2DA46;"
          >
            Un besoin urgent ? Parlons-en.
          </h2>

          <form class="flex flex-col gap-5">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[16px] w-full" style="gap: 16px;">
              <input
                type="text"
                placeholder="Nom & Prénoms"
                class="w-full md:w-[162px] h-[42px] px-[30px] py-[10px] border border-gray-300 rounded-[3px] bg-white text-gray-700 outline-none"
              />

              <input
                type="email"
                placeholder="Email"
                class="w-full md:w-[162px] h-[42px] px-[30px] py-[10px] border border-gray-300 rounded-[3px] bg-white text-gray-700 outline-none"
              />

              <input
                type="tel"
                placeholder="Tél"
                class="w-full md:w-[162px] h-[42px] px-[30px] py-[10px] border border-gray-300 rounded-[3px] bg-white text-gray-700 outline-none"
              />

              <input
                type="text"
                placeholder="Objet"
                class="w-full md:w-[162px] h-[42px] px-[30px] py-[10px] border border-gray-300 rounded-[3px] bg-white text-gray-700 outline-none"
              />
            </div>

            <textarea
              rows="4"
              placeholder="Message..."
              class="w-full md:w-[340px] h-[104px] px-[30px] py-[10px] border border-gray-300 rounded-[3px] bg-white text-gray-700 outline-none resize-none"
            ></textarea>

            <button
              type="submit"
              class="w-[193px] h-[44px] px-[10px] py-[5px] rounded-[3px] flex items-center justify-center gap-[10px] bg-[#F2DA46] border-none cursor-pointer"
            >
              <span
                class="w-[84px] h-[29px] text-[20px] font-bold text-[#0A1E3F] flex items-center justify-center"
                style="font-family: 'Be Vietnam Pro', sans-serif; letter-spacing: 5%;"
              >
                Envoyez
              </span>
            </button>
          </form>
        </div>
      </div>

      <hr class="border-gray-500 my-6 border-t border-white" />

      <div class="flex flex-col md:flex-row justify-between text-sm">
        <div class="flex space-x-4 mb-2 md:mb-0">
          <a href="#" class="hover:text-yellow-400">Privacy Policy</a>
          <span>.</span>
          <a href="#" class="hover:text-yellow-400">Terms & Construction</a>
          <span>.</span>
          <a href="#" class="hover:text-yellow-400">FAQ</a>
        </div>
        <div class="text-right">
          <router-link to="/mention_legale" class="hover:text-yellow-400">
            Copyright 2022 DELCOM | Mentions légales et Politique de confidentialité
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Footer statique, pas de script nécessaire
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap');

footer {
  font-family: 'Be Vietnam Pro', sans-serif;
}

a {
  transition: color 0.3s ease;
}

button {
  transition: all 0.3s ease;
}

/* Responsive pour mobile */
@media (max-width: 767px) {
  .max-w-[1490px] {
    padding: 20px;
  }

  .flex.flex-col.md\:flex-row {
    flex-direction: column;
  }

  .w-full.md\:w-\[340px\] {
    width: 100%;
  }

  .grid.grid-cols-2 {
    grid-template-columns: 1fr;
  }

  .md\:w-[162px] {
    width: 100%;
  }

  .md\:w-[340px] {
    width: 100%;
  }
}
</style>
