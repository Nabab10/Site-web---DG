<template>
  <footer
    class="w-full text-white"
    style="border-top-left-radius: 50px; border-top-right-radius: 50px; background: linear-gradient(180deg, #0619C1 0%, #030C5B 100%);"
  >
    <div
      class="w-full max-w-[1440px] mx-auto px-6 md:px-20 py-14 md:py-[59px]"
    >
      <div
        class="flex flex-col md:flex-row justify-between gap-8 md:gap-[50px]"
      >
        <!-- Section Entreprise -->
        <div class="flex flex-col w-full md:w-[263px] gap-6 md:gap-[30px]">
          <div class="flex items-center">
            <img
              src="@/assets/images/image 1.png"
              alt="Delcom Logo"
              class="w-[230px] h-[61px]"
            />
          </div>

          <p class="text-[16px] leading-[24px] font-normal">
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
        <div class="flex flex-col w-full md:w-[141px] space-y-4">
          <h3 class="text-[#F2DA46] font-bold text-[18px]">Liens Utiles</h3>
          <a href="#" class="hover:text-yellow-400">Qui sommes-nous</a>
          <a href="#" class="hover:text-yellow-400">Nos services</a>
          <a href="#" class="hover:text-yellow-400">Blog</a>
          <a href="#" class="hover:text-yellow-400">Contactez-nous</a>
        </div>

        <!-- Adresse -->
        <div class="flex flex-col w-full md:w-[263px] gap-4">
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

        <!-- Newsletter -->
        <div class="flex flex-col w-full md:w-[263px] gap-5">
          <h3 class="text-white font-bold text-[20px]">Notre Newsletter</h3>
          <input
            type="email"
            placeholder="Votre mail"
            class="w-full p-3.5 rounded text-black bg-white"
            style="border-radius: 5px;"
          />
          <button
            class="w-full p-3.5 rounded bg-[#F2DA46] text-black font-semibold text-[15px] transition-colors duration-300 hover:bg-[#e6c23f]"
            style="border-radius: 5px;"
          >
            Inscrivez-vous maintenant
          </button>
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
          <router-link
            to="/mention_legale"
            class="hover:text-yellow-400"
          >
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
/* Police personnalisée */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap');

/* Application de la police à tout le footer */
footer {
  font-family: 'Be Vietnam Pro', sans-serif;
}

/* Style des liens */
a {
  transition: color 0.3s ease;
}

/* Style des boutons */
button {
  transition: all 0.3s ease;
}

/* Responsive pour mobile */
@media (max-width: 767px) {
  .max-w-[1440px] {
    padding: 20px;
  }

  /* Ajustement des colonnes en mode mobile */
  .flex.flex-col.md\:flex-row {
    flex-direction: column;
  }

  /* Largeur pleine pour les sections en mobile */
  .w-full.md\:w-\[263px\],
  .w-full.md\:w-\[141px\] {
    width: 100%;
  }
}
</style>
