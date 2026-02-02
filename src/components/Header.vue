<template>
  <div
    class="flex w-full lg:w-[1240px] h-[60px] lg:h-[84px] px-4 lg:pl-[40px] lg:pr-[40px] lg:px-[20px] items-center justify-between lg:rounded-[100px] bg-white/30 backdrop-blur-[20px] opacity-100 navbar-glass">
    <!-- Logo -->
    <router-link to="/" class="flex-shrink-0">
      <img src="@/assets/images/logo.png" alt="Logo Delcom Group" class="w-[120px] lg:w-[171px] h-auto object-contain" />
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

        <div ref="expertiseRef">
          <button @click="toggleExpertise"
            class="flex items-center gap-2 text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
            Notre expertise
            <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': isExpertiseOpen }"
              fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <!-- Menu déroulant Notre expertise -->
          <div v-if="isExpertiseOpen"
            class="absolute top-full mt-3 w-[380px] bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center">
            <router-link to="/Expertise-1"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">RNI & CEM / EMF & EM Compliance</span>
            </router-link>
            <router-link to="/Expertise-2"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">QoS mobile / Mobile QoS</span>
            </router-link>
            <router-link to="/Expertise-3"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
              <span class="w-[300px] h-[30px] text-center flex items-center justify-center">IoT appliqué / Applied IoT</span>
            </router-link>
          </div>
        </div>

        <!-- Bouton Formations -->
        <div ref="formationsRef">
          <button @click="toggleFormations"
            class="flex items-center gap-2 text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
            Formations
            <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': isFormationsOpen }"
              fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <!-- Menu déroulant Formations -->
          <div v-if="isFormationsOpen"
            class="absolute top-full mt-3 w-[494px] bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center">
            <router-link to="/Formation"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
              <span class="w-[450px] h-[30px] text-center flex items-center justify-center">Réseaux (Cisco NetAcad) / Networking (Cisco NetAcad)</span>
            </router-link>
            <router-link to="/Formation"
              class="flex items-center justify-center gap-[10px] w-full h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
              <span class="w-[450px] h-[30px] text-center flex items-center justify-center">Fibre optique / Fiber optics (théorie + pratique)</span>
            </router-link>
          </div>
        </div>

        
        <router-link to="/References"
          class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover"
          :class="{ 'router-link-active': route.path === '/services' }">
          Références
        </router-link>
        <router-link to="/Ressources"
          class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover"
          :class="{ 'router-link-active': route.path === '/blogs' }">
          Ressources
        </router-link>
      </div>

      <router-link to="/demander-devis"
        class="contact-btn w-[175px] h-[38px] flex items-center justify-center rounded-[50px] bg-white transition-all duration-300 gap-[10px]">
        <span class="contact-text">Demandez un devis</span>
        <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="contact-icon" />
      </router-link>
    </nav>

    <!-- Menu Mobile/Tablette -->
    <teleport to="body">
      <div v-if="isMobileMenuOpen" class="lg:hidden fixed inset-0 z-[9999] bg-black/70">
        <div class="absolute top-0 right-0 w-[85%] max-w-[380px] h-full bg-white shadow-lg p-4 pt-6 overflow-y-auto text-black">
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
              <router-link to="/Formation" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">Réseaux (Cisco NetAcad)</router-link>
              <router-link to="/Formation" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">Fibre optique / Fiber optics</router-link>
            </div>
          </div>

          <router-link to="/Ressources" 
            class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded transition-colors"
            :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/blogs' }"
            @click="toggleMobileMenu">Ressources</router-link>
          <router-link to="/References" 
            class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded transition-colors"
            :class="{ 'bg-[#F2DA46] text-[#030C5B] font-bold': route.path === '/services' }"
            @click="toggleMobileMenu">Références</router-link>
          
          <!-- Bouton Demander un devis dans le menu -->
          <div class="pt-4 border-t border-gray-200">
            <router-link to="/demander-devis"  class="contact-btn-mobile w-full flex items-center justify-center rounded-[50px] bg-[#F2DA46] transition-all duration-300 gap-[10px] py-3 px-4" @click="toggleMobileMenu">
              <span class="contact-text-mobile text-[14px] font-be-vietnam font-normal text-[#030C5B]">Demandez un devis</span>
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

const isExpertiseOpen = ref(false);
const isFormationsOpen = ref(false);
const isMobileMenuOpen = ref(false);
const isMobileExpertiseOpen = ref(false);
const isMobileFormationsOpen = ref(false);

function toggleExpertise() {
  isExpertiseOpen.value = !isExpertiseOpen.value;
  if (isExpertiseOpen.value) isFormationsOpen.value = false;
}

function toggleFormations() {
  isFormationsOpen.value = !isFormationsOpen.value;
  if (isFormationsOpen.value) isExpertiseOpen.value = false;
}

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

const expertiseRef = ref(null);
const formationsRef = ref(null);

function handleClickOutside(event) {
  if (isExpertiseOpen.value && expertiseRef.value && !expertiseRef.value.contains(event.target)) {
    isExpertiseOpen.value = false;
  }
  if (isFormationsOpen.value && formationsRef.value && !formationsRef.value.contains(event.target)) {
    isFormationsOpen.value = false;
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

