<template>
  <div>
    <!-- Navbar mobile/tablette -->
    <div class="lg:hidden w-full flex justify-between items-center px-4">
      <img src="@/assets/images/LOGO copie 1.png" alt="Logo Delcom Group" class="w-[120px] h-auto object-contain flex-shrink-0" />
      <!-- Bouton menu hamburger pour mobile et tablette -->
      <button @click="toggleMobileMenu" class="p-2 rounded-md focus:outline-none flex-shrink-0">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>

    <!-- Menu Mobile/Tablette -->
    <div v-if="isMobileMenuOpen" class="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-70">
      <div class="absolute top-0 right-0 w-[85%] h-full bg-white shadow-lg p-4 overflow-y-auto">
        <div class="flex justify-end mb-4">
          <button @click="toggleMobileMenu" class="p-2 rounded-md">
            <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav class="flex flex-col space-y-4">
          <router-link to="/" class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded" @click="toggleMobileMenu">Accueil</router-link>
          <router-link to="/apropos" class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded" @click="toggleMobileMenu">À propos</router-link>

          <!-- Menu Notre expertise avec sous-menus -->
          <div class="border-b border-gray-200 pb-2">
            <button @click="toggleMobileExpertise" class="flex justify-between items-center w-full text-black font-be-vietnam font-normal text-base py-2 px-4 rounded">
              <span>Notre expertise</span>
              <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': isMobileExpertiseOpen }" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div v-if="isMobileExpertiseOpen" class="ml-4 mt-2 space-y-2">
              <router-link to="/Expertise-1" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">RNI & CEM / EMF & EM Compliance</router-link>
              <router-link to="/Expertise-2" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">QoS mobile / Mobile QoS</router-link>
              <router-link to="/Expertise-3" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">IoT appliqué / Applied IoT</router-link>
            </div>
          </div>

          <!-- Menu Formations avec sous-menus -->
          <div class="border-b border-gray-200 pb-2">
            <button @click="toggleMobileFormations" class="flex justify-between items-center w-full text-black font-be-vietnam font-normal text-base py-2 px-4 rounded">
              <span>Formations</span>
              <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': isMobileFormationsOpen }" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div v-if="isMobileFormationsOpen" class="ml-4 mt-2 space-y-2">
              <router-link to="/Formations" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">Réseaux (Cisco NetAcad)</router-link>
              <router-link to="/fibre" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">Fibre optique / Fiber optics</router-link>
            </div>
          </div>

          <router-link to="/Ressources" class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded" @click="toggleMobileMenu">Ressources</router-link>
          <router-link to="/References" class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded" @click="toggleMobileMenu">Références</router-link>
          
          <!-- Bouton Demander un devis dans le menu -->
          <div class="pt-4 border-t border-gray-200">
            <a href="#" class="contact-btn-mobile w-full flex items-center justify-center rounded-[50px] bg-[#F2DA46] transition-all duration-300 gap-[10px] py-3 px-4" @click="toggleMobileMenu">
              <span class="contact-text-mobile text-[14px] font-be-vietnam font-normal text-[#030C5B]">Demandez un devis</span>
              <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="w-[12px] h-[12px]" />
            </a>
          </div>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const isMobileMenuOpen = ref(false);
const isMobileExpertiseOpen = ref(false);
const isMobileFormationsOpen = ref(false);

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
  if (!isMobileMenuOpen.value) {
    isMobileExpertiseOpen.value = false;
    isMobileFormationsOpen.value = false;
  }
}

function toggleMobileExpertise() {
  isMobileExpertiseOpen.value = !isMobileExpertiseOpen.value;
}

function toggleMobileFormations() {
  isMobileFormationsOpen.value = !isMobileFormationsOpen.value;
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap');

.font-be-vietnam {
  font-family: 'Be Vietnam Pro', sans-serif;
}

/* Bouton Contactez-nous */
.contact-btn {
  padding: 8px 15px;
  gap: 10px;
  border-radius: 50px;
  opacity: 1;
}

.contact-btn:hover {
  width: 180px;
  height: 38px;
  background-color: #F2DA46;
}

.contact-text {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  color: #030C5B;
  text-align: center;
}

.contact-btn:hover .contact-text {
  color: #030C5B;
}

.contact-icon {
  width: 12px;
  height: 12px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.contact-btn:hover .contact-icon {
  opacity: 1;
}

/* Bouton Demander un devis dans le menu mobile */
.contact-btn-mobile {
  transition: all 0.3s ease;
}

.contact-btn-mobile:hover {
  background-color: #FFE066;
  transform: scale(1.02);
}

.contact-text-mobile {
  font-weight: 500;
}
</style>

