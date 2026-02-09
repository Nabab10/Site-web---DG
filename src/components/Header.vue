<template>
  <div
    class="flex w-full lg:w-[1240px] h-[60px] lg:h-[84px] px-4 lg:pl-[40px] lg:pr-[40px] lg:px-[20px] items-center justify-between lg:rounded-[100px] bg-white/30 backdrop-blur-[20px] opacity-100 navbar-glass">
    <!-- Logo -->
    <router-link to="/" class="flex-shrink-0">
      <img src="@/assets/images/logo.png" alt="Logo Delcom Group"
        class="w-[120px] lg:w-[171px] h-auto object-contain" />
    </router-link>

    <!-- Menu burger pour mobile/tablette -->
    <button @click="toggleMobileMenu" class="lg:hidden p-2 rounded-md focus:outline-none flex-shrink-0">
      <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    <!-- Navigation desktop -->
    <nav class="hidden lg:flex w-[1019px] h-[40px] items-center justify-end gap-[20px] opacity-100">
      <div class="flex items-center justify-start gap-[50px] px-[40px] py-[10px] rounded-[50px] opacity-100"
        style="width: 793px; height: 40px; gap: 25px;">
        <router-link to="/"
          class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover"
          :class="{ 'router-link-active': route.path === '/' }">
          Accueil
        </router-link>

        <router-link to="/a-propos"
          class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover"
          :class="{ 'router-link-active': route.path === '/a-propos' }">
          À propos
        </router-link>

        <!-- NOS SERVICES -->
        <div ref="servicesRef">
          <button @click="toggleServices"
            class="flex items-center gap-2 text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
            Nos Services
            <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': isServicesOpen }" fill="none"
              stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <!-- Dropdown NOS SERVICES -->
          <!-- Dropdown NOS SERVICES -->
          <div v-if="isServicesOpen"
            class="absolute top-full mt-3 w-[380px] bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center">

            <router-link to="/rni-cem"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 font-[600] font-be-vietnam text-[16px] leading-[30px] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]"
              :class="route.path === '/rni-cem' ? 'bg-[#FFF3A7] text-[#030C5B]' : 'bg-white text-[#0B1B5C]'">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">Conformité électromagnétique
                / EMF Compliance</span>
            </router-link>

            <router-link to="/qos-mobile"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 font-[600] font-be-vietnam text-[16px] leading-[30px] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]"
              :class="route.path === '/qos-mobile' ? 'bg-[#FFF3A7] text-[#030C5B]' : 'bg-white text-[#0B1B5C]'">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">QoS / QoE & optimisation
                réseau</span>
            </router-link>
            
            <!-- Compatibilité électromagnétique - Page non prête -->
            
            <router-link to="/com-electro"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 font-[600] font-be-vietnam text-[16px] leading-[30px] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]"
              :class="route.path === '/com-electro' ? 'bg-[#FFF3A7] text-[#030C5B]' : 'bg-white text-[#0B1B5C]'">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">Compatibilité électromagnétique</span>
            </router-link>

            <router-link to="/iot"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 font-[600] font-be-vietnam text-[16px] leading-[30px] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]"
              :class="route.path === '/iot' ? 'bg-[#FFF3A7] text-[#030C5B]' : 'bg-white text-[#0B1B5C]'">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">IoT & solutions data</span>
            </router-link>

            <!-- Fibre optique - Page non prête -->
            
            <router-link to="/fibre-optique"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 font-[600] font-be-vietnam text-[16px] leading-[30px] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]"
              :class="route.path === '/fibre-optique' ? 'bg-[#FFF3A7] text-[#030C5B]' : 'bg-white text-[#0B1B5C]'">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">Fibre optique</span>
            </router-link>
            
            <!-- Audit & conseil - Page non prête -->
            
            <router-link to="/audit-conseil"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 font-[600] font-be-vietnam text-[16px] leading-[30px] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]"
              :class="route.path === '/audit-conseil' ? 'bg-[#FFF3A7] text-[#030C5B]' : 'bg-white text-[#0B1B5C]'">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">Audit & conseil</span>
            </router-link>

            <!-- FORMATIONS DANS NOS SERVICES -->
            <router-link to="/formation"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 font-[600] font-be-vietnam text-[16px] leading-[30px] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]"
              :class="route.path === '/formation' ? 'bg-[#FFF3A7] text-[#030C5B]' : 'bg-white text-[#0B1B5C]'">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">Formations</span>
            </router-link>
          </div>
        </div>

        <router-link to="/reference"
          class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover"
          :class="{ 'router-link-active': route.path === '/reference' || route.path === '/references' || route.path === '/References' }">
          Références
        </router-link>
        <router-link to="/ressource"
          class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover"
          :class="{ 'router-link-active': route.path === '/ressource' || route.path === '/ressources' || route.path === '/Ressources' || route.path === '/Ressource' }">
          Ressources
        </router-link>
        <router-link to="/certification"
          class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover"
          :class="{ 'router-link-active': route.path === '/certification' || route.path === '/certification' || route.path === '/Certification' || route.path === '/Certification' }">
          Certification
        </router-link>
      </div>

      <router-link to="/contact"
        class="contact-btn w-[175px] h-[38px] flex items-center justify-center rounded-[50px] bg-white transition-all duration-300 gap-[10px]">
        <span class="contact-text">Nous contacter</span>
        <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="contact-icon" />
      </router-link>
    </nav>

    <!-- Menu Mobile/Tablette -->
    <teleport to="body">
      <div v-if="isMobileMenuOpen" class="lg:hidden fixed inset-0 z-[9999] bg-black/70">
        <div
          class="absolute top-0 right-0 w-[85%] max-w-[380px] h-full bg-white shadow-lg p-4 pt-6 overflow-y-auto text-black">
          <div class="flex justify-end mb-4">
            <button @click="toggleMobileMenu" class="p-2 rounded-md">
              <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav class="flex flex-col space-y-2">
            <router-link to="/" @click="toggleMobileMenu" class="flex items-center justify-start pb-2">
              <img src="@/assets/logos/delcom.png" alt="Delcom" class="w-32 h-32 object-contain" />
            </router-link>
            <router-link to="/"
              class="text-black font-be-vietnam font-normal text-base hover:bg-gray-200 px-4 rounded transition-colors"
              @click="toggleMobileMenu">Accueil</router-link>

            <router-link to="/a-propos"
              class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded transition-colors"
              @click="toggleMobileMenu">À propos</router-link>

            <!-- Menu NOS SERVICES avec sous-menus -->
            <div class="border-b border-gray-200 pb-2">
              <button @click="toggleMobileServices"
                class="flex justify-between items-center w-full text-black font-be-vietnam font-normal text-base py-2 px-4 rounded">
                <span>Nos Services</span>
                <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': isMobileServicesOpen }"
                  fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div v-if="isMobileServicesOpen" class="ml-4 mt-2 space-y-2">
                <router-link to="/rni-cem"
                  class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded transition-colors"
                  :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/rni-cem' }"
                  @click="handleMobileNav">RNI & CEM / EMF & EM Compliance</router-link>
                <router-link to="/qos-mobile"
                  class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded transition-colors"
                  :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/qos-mobile' }"
                  @click="handleMobileNav">QoS mobile / Mobile QoS</router-link>
                
                <!-- Compatibilité électromagnétique - Page non prête -->
                
                <router-link to="/com-electro"
                  class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded transition-colors"
                  :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/com-electro' }"
                  @click="handleMobileNav">Compatibilité électromagnétique</router-link>
                
                <router-link to="/iot"
                  class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded transition-colors"
                  :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/iot' }"
                  @click="handleMobileNav">IoT appliqué / Applied IoT</router-link>

                  <router-link to="/fibre-optique"
                  class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded transition-colors"
                  :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/fibre-optique' }"
                  @click="handleMobileNav">Fibre optique</router-link>

                  <router-link to="/audit-conseil"
                  class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded transition-colors"
                  :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/audit-conseil' }"
                  @click="handleMobileNav">Audit & Conseil</router-link>

                <!-- FORMATIONS DANS NOS SERVICES -->
                <router-link to="/formation"
                  class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded transition-colors"
                  :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/formation' }"
                  @click="handleMobileNav">Formations</router-link>
              </div>

            </div>

            <router-link to="/ressource"
              class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded transition-colors"
              :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/ressource' || route.path === '/ressources' || route.path === '/Ressources' || route.path === '/Ressource' }"
              @click="toggleMobileMenu">Ressources</router-link>
            <router-link to="/reference"
              class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded transition-colors"
              :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/reference' || route.path === '/references' || route.path === '/References' }"
              @click="toggleMobileMenu">Références</router-link>
            <router-link to="/certification"
              class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded transition-colors"
              :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/certification' || route.path === '/certification' || route.path === '/Certification' }"
              @click="toggleMobileMenu">Certification</router-link>

            <!-- Bouton Nous contacter dans le menu -->
            <div class="pt-4 border-t border-gray-200">
              <router-link to="/contact"
                class="contact-btn-mobile w-full flex items-center justify-center rounded-[50px] bg-[#F2DA46] transition-all duration-300 gap-[10px] py-3 px-4"
                @click="handleMobileNav">
                <span class="contact-text-mobile text-[14px] font-be-vietnam font-normal text-[#030C5B]">Nous
                  contacter</span>
                <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="w-[12px] h-[12px]" />
              </router-link>
            </div>
          </nav>
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const isServicesOpen = ref(false);
const isMobileMenuOpen = ref(false);
const isMobileServicesOpen = ref(false);

function toggleServices() {
  isServicesOpen.value = !isServicesOpen.value;
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
  if (!isMobileMenuOpen.value) {
    isMobileServicesOpen.value = false;
  }
}

function toggleMobileServices() {
  isMobileServicesOpen.value = !isMobileServicesOpen.value;
}

function handleMobileNav() {
  // Fermer le menu après un court délai pour permettre la navigation
  setTimeout(() => {
    isMobileMenuOpen.value = false;
    isMobileServicesOpen.value = false;
  }, 100);
}

const servicesRef = ref(null);

function handleClickOutside(event) {
  if (isServicesOpen.value && servicesRef.value && !servicesRef.value.contains(event.target)) {
    isServicesOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap');

.font-be-vietnam {
  font-family: 'Be Vietnam Pro', sans-serif;
}

.navbar-glass {
  box-shadow:
    inset 2px 2px 2px rgba(3, 12, 91, 0.12),
    0px 0px 5px rgba(134, 133, 133, 0.25),
    0px 4px 4px rgba(0, 0, 0, 0.25);
}

.nav-link-hover {
  position: relative;
  padding-bottom: 6px;
  opacity: 1;
}

.nav-link-hover::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -0.1px;
  width: 0%;
  height: 3px;
  background-color: #F2DA46;
  transition: width 0.3s ease;
}

.nav-link-hover:hover::after {
  width: 100%;
}

.router-link-active {
  color: #F2DA46;
}

.router-link-active::after {
  width: 100%;
  background-color: #F2DA46;
}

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
