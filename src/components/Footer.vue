<template>
  <footer class="w-full text-white bg-gradient-to-b from-[#1a3db8] to-[#0d1f5f] font-['Be_Vietnam_Pro']">
    <div class="w-full max-w-[1490px] mx-auto px-5 md:px-10 lg:px-20 py-12 md:py-16">
      <!-- 4 colonnes principales -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-8 mb-8">
        <!-- Colonne 1: Informations Entreprise -->
        <div class="flex flex-col gap-4">
          <div class="flex items-center">
            <img
              src="@/assets/logos/logo_dark.png"
              alt="Delcom Logo"
              class="h-[61px] w-auto object-contain"
            />
          </div>
          <p class="text-sm leading-6 text-white/90">
            DELCOM est une entreprise spécialisée dans les domaines des réseaux informatiques et de télécommunications, la formation pratique, ainsi que les mesures d'expositions aux ondes électromagnétiques.
          </p>
        </div>

        <!-- Colonne 2: Quick Links -->
        <div class="flex flex-col gap-4">
          <h3 class="text-white font-bold text-base mb-2">Liens Utiles</h3>
          <div class="flex flex-col gap-3">
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">A propos</a>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Contactez-nous</a>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Notre expertise</a>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Formations</a>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Ressources</a>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Références</a>
          </div>
        </div>

        <!-- Colonne 3: Community -->
        <div class="flex flex-col gap-4">
          <h3 class="text-white font-bold text-base mb-2">Communauté</h3>
          <div class="flex flex-col gap-3">
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Documents</a>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm flex items-center gap-1">
              Supports
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <a href="#" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">FAQs</a>
            <router-link to="/mention_legale" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">
              Politique de confidentialité
            </router-link>
            <a href="https://delcomgroup-tech.org/" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Actualités et blogs</a>
            <router-link to="/Condition" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Conditions d'utilisation</router-link>
            <router-link to="/Cookies" class="text-white/90 hover:text-white transition-colors duration-300 text-sm">Politique des cookies</router-link>
          </div>
        </div>

        <!-- Colonne 4: Contact & Réseaux sociaux -->
        <div class="flex flex-col gap-6">
          <div class="flex flex-col gap-4">
            <h3 class="text-white font-bold text-base">Contact</h3>
            <div class="flex flex-col gap-2 text-sm text-white/90">
              <p>Ouédo, Cité Béthel GCITT, Villa 24k, Abomey-Calavi</p>
              <p>02 BP 1381 Cotonou, BENIN</p>
              <p>infos@delcom-tech.com</p>
              <p>Tel : +229 9113 4880</p>
            </div>
          </div>

          <div class="flex flex-col gap-4">
            <h3 class="text-white font-bold text-base">Suivez-nous</h3>
            <div class="flex gap-3">
              <a 
                href="https://www.facebook.com/delcomBj/?locale=fr_FR" 
                target="_blank"
                rel="noopener noreferrer"
                class="w-10 h-10 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <img src="@/assets/images/Group.png" alt="Facebook" class="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/delcomgroup/" 
                target="_blank"
                rel="noopener noreferrer"
                class="w-10 h-10 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <img src="@/assets/images/Group (1).png" alt="Instagram" class="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/delcomgroup/" 
                target="_blank"
                rel="noopener noreferrer"
                class="w-10 h-10 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <img src="@/assets/images/Group (2).png" alt="LinkedIn" class="w-5 h-5" />
              </a>
              <a 
                href="https://www.youtube.com/@delcomgroup2257" 
                target="_blank"
                rel="noopener noreferrer"
                class="w-10 h-10 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <img src="@/assets/images/Group (3).png" alt="YouTube" class="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Ligne de séparation -->
      <hr class="border-t border-white/20 my-6" />

      <!-- Section copyright -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
        <div class="text-center md:text-left">
          <p>Copyright © 2024 DELCOM. Tous droits réservés.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 text-center md:text-right">
          <router-link to="/mention_legale" class="hover:text-white transition-colors duration-300">
            Mentions légales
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
</style>
