<template>
  <div class="bg-site w-full">
    <!-- Header -->
    <header class="relative flex justify-center items-start overflow-hidden pt-[30px] pb-[30px] px-[15px] lg:px-[30px]">
      <!-- Conteneur vidéo avec overlay -->
      <div class="relative w-full h-[350px] lg:w-[1540px] lg:h-[636px] rounded-[25px] lg:rounded-[50px] overflow-hidden">
        <video autoplay loop muted class="w-full h-full object-cover">
          <source src="@/assets/videos/ITSupportSpecialist.mp4" type="video/mp4" />
          Votre navigateur ne supporte pas la balise vidéo.
        </video>
        <!-- Overlay dégradé semi-transparent -->
        <div class="absolute inset-0 bg-gradient-to-b from-[rgba(3,12,91,0.2)] to-[rgba(5,19,145,0.2)] rounded-[25px] lg:rounded-[50px]"></div>

        <!-- Contenu texte overlay pour mobile et tablette -->
        <div class="absolute inset-0 z-10 flex flex-col items-center justify-between pt-8 pb-12 px-4 lg:hidden">
          <!-- Navbar mobile/tablette -->
          <div class="w-full flex justify-between items-center mb-4">
            <img src="@/assets/images/LOGO copie 1.png" alt="Logo Delcom Group" class="w-[120px] h-auto object-contain" />

            <div class="flex items-center gap-2">
              <a href="#" class="contact-btn w-[130px] h-[35px] flex items-center justify-center rounded-[50px] bg-white transition-all duration-300 gap-[10px]">
                <span class="contact-text text-[12px]">Demandez un devis</span>
                <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="contact-icon w-[12px] h-[12px]" />
              </a>

              <!-- Bouton menu hamburger pour mobile et tablette -->
              <button @click="toggleMobileMenu" class="p-2 rounded-md focus:outline-none">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Contenu principal mobile/tablette -->
          <div class="flex flex-col items-start text-left px-2">
            <h1 class="text-[22px] lg:text-[55px] leading-[20px] lg:leading-[60px] font-langar font-normal text-white mb-4">
              Des <span class="text-yellow-400">solutions</span> technologiques complètes pour connecter, sécuriser et former
            </h1>
            <p class="text-[14px] lg:text-[20px] leading-[20px] lg:leading-[24px] font-be-vietnam font-normal text-white mb-6">
              <span class="font-bold">DELCOM Group</span> est une entreprise spécialisée dans les mesures et audits des rayonnements électromagnétiques non ionisants, réseaux informatiques et de télécommunications.
            </p>
            <button class="savoir-btn flex items-center justify-center gap-[10px] w-[160px] h-[45px]">
              <span class="savoir-text text-[14px]">En savoir plus</span>
              <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="savoir-icon w-[12px] h-[12px]" />
            </button>
          </div>
        </div>

        <!-- Contenu texte overlay pour desktop -->
        <div class="absolute inset-0 z-10 hidden lg:flex flex-col items-center justify-start pt-12 px-4">
          <!-- Navbar pour desktop -->
          <div class="w-[1240px] h-[84px] pl-[40px] pr-[40px] px-[20px] py-[20px] flex items-center justify-between rounded-[100px] bg-white/30 backdrop-blur-[20px] opacity-100 mb-16 navbar-glass">
            <img src="@/assets/images/LOGO copie 1.png" alt="Logo Delcom Group" class="w-[171px] h-[44px] object-contain" />

            <nav class="w-[1019px] h-[40px] flex items-center justify-end gap-[20px] opacity-100">
              <div class="flex items-center justify-start gap-[50px] px-[40px] py-[10px] rounded-[50px] opacity-100" style="width: 793px; height: 40px; gap: 25px;">
                <router-link to="/" class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
                  Accueil
                </router-link>

                <router-link to="/apropos" class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
                  À propos
                </router-link>

                <div ref="expertiseRef">
                  <button @click="toggleExpertise" class="flex items-center gap-2 text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
                    Notre expertise
                    <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': isExpertiseOpen }" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <!-- Menu déroulant Notre expertise -->
                  <div v-if="isExpertiseOpen" class="absolute top-full mt-3 w-[380px] bg-white rounded-xl shadow-lg overflow-hidden">
                    <router-link to="/rni-cem" class="flex items-center justify-center gap-[10px] w-[380px] h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
                      <span class="w-[300px] h-[30px] text-center">RNI & CEM / EMF & EM Compliance</span>
                    </router-link>
                    <router-link to="/qos-mobile" class="flex items-center justify-center gap-[10px] w-[380px] h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
                      <span class="w-[300px] h-[30px] text-center">QoS mobile / Mobile QoS</span>
                    </router-link>
                    <router-link to="/iot" class="flex items-center justify-center gap-[10px] w-[380px] h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
                      <span class="w-[300px] h-[30px] text-center">IoT appliqué / Applied IoT</span>
                    </router-link>
                  </div>
                </div>

                <!-- Bouton Formations -->
                <div ref="formationsRef">
                  <button @click="toggleFormations" class="flex items-center gap-2 text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
                    Formations
                    <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': isFormationsOpen }" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <!-- Menu déroulant Formations -->
                  <div v-if="isFormationsOpen" class="absolute top-full mt-3 w-[494px] bg-white rounded-xl shadow-lg overflow-hidden">
                    <router-link to="/reseaux" class="flex items-center justify-center gap-[10px] w-[494px] h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
                      <span class="w-[450px] h-[30px] text-center">Réseaux (Cisco NetAcad) / Networking (Cisco NetAcad)</span>
                    </router-link>
                    <router-link to="/fibre" class="flex items-center justify-center gap-[10px] w-[494px] h-[50px] px-[20px] py-[15px] border-t border-gray-300 bg-white font-[600] font-be-vietnam text-[16px] leading-[30px] text-[#0B1B5C] text-center transition-all duration-300 hover:h-[60px] hover:bg-[#FFF3A7]">
                      <span class="w-[450px] h-[30px] text-center">Fibre optique / Fiber optics (théorie + pratique)</span>
                    </router-link>
                  </div>
                </div>

                <router-link to="/blogs" class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
                  Ressources
                </router-link>
                <router-link to="/services" class="text-white font-be-vietnam font-normal text-base hover:HoverA1 transition nav-link-hover">
                  Références
                </router-link>
              </div>

              <a href="#" class="contact-btn w-[175px] h-[38px] flex items-center justify-center rounded-[50px] bg-white transition-all duration-300 gap-[10px]">
                <span class="contact-text">Demandez un devis</span>
                <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="contact-icon" />
              </a>
            </nav>
          </div>

          <!-- Contenu principal pour desktop -->
          <div class="hidden lg:flex w-[1240px] h-[379px] px-[30px] pr-[20px] flex-col gap-[24px] opacity-100 max-w-full">
            <h1 class="w-[815px] h-[180px] text-[55px] leading-[60px] tracking-[0] font-langar font-normal text-white opacity-100">
              Des <span class="text-yellow-400">solutions</span> technologiques complètes pour connecter, sécuriser et former
            </h1>
            <p class="w-[597px] h-[100px] text-[20px] leading-[20px] tracking-[0] font-be-vietnam font-normal text-white opacity-100">
              <span class="font-bold">DELCOM Group</span> est une entreprise spécialisée dans les mesures et audits des rayonnements électromagnétiques non ionisants, réseaux informatiques et de télécommunications, le déploiement de la fibre optique, ainsi que la formation pratique aux métiers du numérique.
            </p>
            <div>
              <button class="savoir-btn flex items-center justify-center gap-[10px]">
                <span class="savoir-text">En savoir plus</span>
                <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="savoir-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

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
              <router-link to="/rni-cem" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">RNI & CEM / EMF & EM Compliance</router-link>
              <router-link to="/qos-mobile" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">QoS mobile / Mobile QoS</router-link>
              <router-link to="/iot" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">IoT appliqué / Applied IoT</router-link>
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
              <router-link to="/reseaux" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">Réseaux (Cisco NetAcad)</router-link>
              <router-link to="/fibre" class="block text-black font-be-vietnam text-sm py-1 hover:bg-gray-100 px-2 rounded" @click="toggleMobileMenu">Fibre optique / Fiber optics</router-link>
            </div>
          </div>

          <router-link to="/blogs" class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded" @click="toggleMobileMenu">Ressources</router-link>
          <router-link to="/services" class="text-black font-be-vietnam font-normal text-base py-2 hover:bg-gray-200 px-4 rounded" @click="toggleMobileMenu">Références</router-link>
        </nav>
      </div>
    </div>

    <!-- SECTION PRESENTATION -->
    <section class="relative bg-[#F6F7FF] overflow-hidden mt-[20px] px-4 lg:px-[12%] py-[30px] mx-auto max-w-[1440px]">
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
    </section>

    <!-- SECTION OFFRES DELCOM GROUP -->
    <section class="mt-[20px] pt-[20px] px-4 lg:px-[50px]">
      <div class="max-w-full lg:max-w-[1240px] mx-auto flex flex-col lg:flex-row">
        <!-- OFFRE 01 -->
        <div class="relative border-b lg:border-r border-[#D6D9F0] w-full lg:w-[488px] h-auto lg:h-[656px] py-6 lg:py-0 px-4 lg:px-0" style="padding-top: 30px; padding-left: 20px; padding-right: 20px;">
          <span class="block lg:absolute top-[20px] lg:top-[40px] left-[20px] lg:left-[70px] text-[60px] lg:text-[96px] font-bold text-[#C9CCE6] opacity-60 leading-none">
            01
          </span>
          <div class="mt-8 lg:mt-[90px] text-center lg:text-left">
            <p class="text-[14px] font-be-vietnam text-black mb-2 lg:mb-3">OFFRE DELCOM GROUP</p>
            <h3 class="text-[20px] lg:text-[28px] font-bold font-be-vietnam leading-[24px] lg:leading-[36px] text-black">RNI & CEM / EMF<br />& EM Compliance</h3>
          </div>
        </div>

        <!-- OFFRE 02 -->
        <div class="relative border-b lg:border-r border-[#D6D9F0] w-full lg:w-[488px] h-auto lg:h-[656px] py-6 lg:py-0 px-4 lg:px-0" style="padding-top: 30px; padding-left: 20px; padding-right: 20px;">
          <span class="block lg:absolute top-[20px] lg:top-[40px] left-[20px] lg:left-[70px] text-[60px] lg:text-[96px] font-bold text-[#C9CCE6] opacity-60 leading-none">
            02
          </span>
          <div class="mt-8 lg:mt-[90px] text-center lg:text-left">
            <p class="text-[14px] font-be-vietnam text-black mb-2 lg:mb-3">OFFRE DELCOM GROUP</p>
            <h3 class="text-[20px] lg:text-[28px] font-bold font-be-vietnam leading-[24px] lg:leading-[36px] text-black">QoS mobile /<br />Mobile QoS</h3>
          </div>
        </div>

        <!-- OFFRE 03 -->
        <div class="relative w-full lg:w-[488px] h-auto lg:h-[656px] py-6 lg:py-0 px-4 lg:px-0" style="padding-top: 30px; padding-left: 20px; padding-right: 20px;">
          <span class="block lg:absolute top-[20px] lg:top-[40px] left-[20px] lg:left-[70px] text-[60px] lg:text-[96px] font-bold text-[#C9CCE6] opacity-60 leading-none">
            03
          </span>
          <div class="mt-8 lg:mt-[90px] text-center lg:text-left">
            <p class="text-[14px] font-be-vietnam text-black mb-2 lg:mb-3">OFFRE DELCOM GROUP</p>
            <h3 class="text-[20px] lg:text-[28px] font-bold font-be-vietnam leading-[24px] lg:leading-[36px] text-black">IoT appliqué /<br />Applied IoT</h3>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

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
@import url('https://fonts.googleapis.com/css2?family=Langar&display=swap');

.font-be-vietnam {
  font-family: 'Be Vietnam Pro', sans-serif;
}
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

/* Background global du site */
.bg-site {
  background-color: #F6F7FF;
  opacity: 1;
}

/* Bouton En savoir plus */
.savoir-btn {
  width: 160px;
  height: 45px;
  padding: 8px 15px;
  border-radius: 50px;
  background-color: #F2DA46;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.savoir-text {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: #030C5B;
  transition: color 0.3s ease;
}

.savoir-icon {
  width: 12px;
  height: 12px;
  opacity: 0;
  transform: translateX(-5px);
  transition: all 0.3s ease;
}

/* Hover */
.savoir-btn:hover {
  width: 180px;
  background-color: #F2DA46;
}

.savoir-btn:hover .savoir-text {
  color: #030C5B;
}

.savoir-btn:hover .savoir-icon {
  opacity: 1;
  transform: translateX(0);
}

/* Media Queries pour mobile/tablette uniquement */
@media (max-width: 1023px) {
  /* Header */
  header {
    padding: 15px;
  }

  /* Conteneur vidéo */
  .relative.w\[1540px\] {
    width: calc(100% + 30px);
    height: 350px;
    border-radius: 25px;
    margin-left: -15px;
    margin-right: -15px;
  }

  /* Réduction des marges entre les sections */
  section {
    margin-top: 10px;
    padding-top: 10px;
  }
}
</style>
