<template>
  <section class="relative flex justify-center items-start overflow-hidden pb-[30px] bg-site">
    <div class="relative w-full h-[350px] lg:h-[636px] overflow-hidden">
      <!-- Image de fond (gif comme sur Home) -->
      <img src="@/assets/videos/video_hero.gif" alt="Hero animation" class="w-full h-full object-cover" />
      <!-- Overlay sombre -->
      <div class="absolute inset-0 bg-black/50"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-[rgba(3,12,91,0.3)] to-[rgba(5,19,145,0.4)]"></div>
      
      <!-- Navigation (comme Header About) -->
      <div class="absolute top-0 left-0 right-0 z-20 flex justify-center pt-0 lg:pt-[30px] px-0 lg:px-[30px]">
        <nav class="navbar">
          <div class="nav-left">
            <img src="/src/assets/images/LOGO copie 1.png" alt="Delcom Group" class="logo" />
          </div>

          <ul class="nav-center">
            <li>
              <router-link to="/" class="nav-link">Accueil</router-link>
            </li>

            <li>
              <router-link to="/a-propos" class="nav-link">À propos</router-link>
            </li>

            <!-- DROPDOWN Expertise -->
            <li class="has-dropdown" ref="expertiseRef">
              <button class="nav-link dropdown-btn" @click="toggleExpertise">
                Notre expertise
                <img
                  src="/src/assets/images/weui_arrow-filled.png"
                  class="chevron-icon"
                  :class="{ 'open': isExpertiseOpen }"
                />
              </button>

              <div v-if="isExpertiseOpen" class="dropdown">
                <router-link to="/rni-cem" class="dropdown-item">RNI & CEM / EMF & EM Compliance</router-link>
                <router-link to="/qos-mobile" class="dropdown-item">QoS mobile / Mobile QoS</router-link>
                <router-link to="/iot" class="dropdown-item">IoT appliqué / Applied IoT</router-link>
              </div>
            </li>

            <!-- DROPDOWN Formations -->
            <li class="has-dropdown" ref="formationsRef">
              <button class="nav-link dropdown-btn" @click="toggleFormations">
                Formations
                <img
                  src="/src/assets/images/weui_arrow-filled.png"
                  class="chevron-icon"
                  :class="{ 'open': isFormationsOpen }"
                />
              </button>

              <div v-if="isFormationsOpen" class="dropdown">
                <router-link to="/reseaux" class="dropdown-item">Réseaux (Cisco NetAcad)</router-link>
                <router-link to="/fibre" class="dropdown-item">Fibre optique / Fiber optics</router-link>
              </div>
            </li>

            <li>
              <router-link to="/blogs" class="nav-link">Ressources</router-link>
            </li>

            <li>
              <router-link to="/services" class="nav-link">Références</router-link>
            </li>
          </ul>

          <div class="nav-right">
            <button class="cta">
              <span class="cta-text">Demandez un devis</span>
              <img src="/src/assets/images/maki_arrow.png" alt="arrow" class="cta-icon" />
            </button>
          </div>
        </nav>
      </div>

      <!-- Contenu texte overlay -->
      <div class="absolute inset-0 z-10 flex flex-col items-center justify-end pb-8 md:pb-12 lg:pb-20 px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col items-center text-center w-full max-w-full md:max-w-[90%] lg:max-w-[1230px] mx-auto space-y-3 md:space-y-4">
          <h1 class="hero-title text-[32px] sm:text-[40px] md:text-[48px] lg:text-[55px] leading-[38px] sm:leading-[48px] md:leading-[55px] lg:leading-[60px] font-langar font-normal text-white opacity-100">
            À propos de nous
          </h1>
          <p class="breadcrumb text-lg sm:text-xl md:text-2xl text-white opacity-90">
            Home / A propos
          </p>
        </div>
      </div>
    </div>

    <!-- BADGE -->
    <div class="badge">
      <span class="badge-text">Agréé ARCEP • Agréé MTFP</span>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const isExpertiseOpen = ref(false);
const isFormationsOpen = ref(false);

const expertiseRef = ref(null);
const formationsRef = ref(null);

function toggleExpertise() {
  isExpertiseOpen.value = !isExpertiseOpen.value;
  if (isExpertiseOpen.value) isFormationsOpen.value = false;
}

function toggleFormations() {
  isFormationsOpen.value = !isFormationsOpen.value;
  if (isFormationsOpen.value) isExpertiseOpen.value = false;
}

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

.font-langar {
  font-family: 'Langar', cursive;
  font-weight: 400;
  font-style: normal;
}

.bg-site {
  background-color: #F6F7FF;
  opacity: 1;
}

/* NAVBAR */
.navbar {
  position: relative;
  width: 100%;
  max-width: 1240px;
  height: 84px;
  padding: 20px 30px 20px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.30);
  backdrop-filter: blur(20px);
  border-radius: 100px;
  box-shadow:
    inset 2px 2px 2px rgba(3, 12, 91, 0.12),
    0px 0px 5px rgba(134, 133, 133, 0.25),
    0px 4px 4px rgba(0, 0, 0, 0.25);
  z-index: 10;
}

.logo {
  width: 171px;
  height: 44px;
}

.nav-center {
  width: 793px;
  height: 40px;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px 40px;
  list-style: none;
  color: #ffffff;
}

.nav-link {
  color: #ffffff;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 700;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0%;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  background: transparent;
  border: none;
  position: relative;
  text-decoration: none;
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 0;
  height: 3px;
  background: #F2DA46;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link.open {
  color: #FFF3A7;
}

.dropdown-btn {
  background: transparent;
  border: none;
  cursor: pointer;
}

.chevron-icon {
  width: 24px;
  height: 12px;
  transition: transform 0.3s ease;
}

.chevron-icon.open {
  transform: rotate(180deg);
}

.has-dropdown {
  position: relative;
}

.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 10px;
  width: 380px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  overflow: hidden;
  z-index: 50;
  border-radius: 12px;
}

.dropdown-item {
  width: 100%;
  padding: 14px 20px;
  text-align: center;
  color: #0B1B5C;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 600;
  text-decoration: none;
  display: block;
  transition: background 0.3s ease;
  border-top: 1px solid #E5E5E5;
}

.dropdown-item:hover {
  background: #FFF3A7;
}

.dropdown-item:first-child {
  border-top: none;
}

.cta {
  width: 175px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  padding: 0;
  border-radius: 22px;
  border: none;
  background: #ffffff;
  color: #030C5BBF;
  font-family: "Be Vietnam Pro";
  font-weight: 400;
  font-size: 14px;
  cursor: pointer;
  opacity: 1;
  transition: all 0.25s ease;
}

.cta:hover {
  width: 200px;
  height: 38px;
  padding: 10px 20px;
  gap: 10px;
  border-radius: 50px;
  background: #F2DA46;
  color: #030C5B;
  justify-content: flex-start;
}

.cta-icon {
  width: 16px;
  height: 16px;
  opacity: 0;
  transform: translateX(-6px);
  transition: all 0.25s ease;
}

.cta:hover .cta-icon {
  opacity: 1;
  transform: translateX(0);
}

.hero-title {
  animation: fadeIn 0.5s ease-out;
  animation-fill-mode: both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* BADGE */
.badge {
  position: relative;
  width: 100%;
  max-width: 1440px;
  height: 111px;
  margin: 0 auto;
  padding: 30px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('/src/assets/images/86babde2e1087be26d65ca7f885d6ab060a7036f.jpg');
  background-size: cover;
  background-position: center;
  border-bottom-left-radius: 50px;
  border-bottom-right-radius: 50px;
  overflow: hidden;
}

.badge::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: rgba(3, 12, 91, 0.76);
  mix-blend-mode: multiply;
  z-index: 0;
}

.badge-text {
  position: relative;
  z-index: 1;
  color: #fff;
  font-family: "Be Vietnam Pro", sans-serif;
  font-weight: 700;
  font-size: 40px;
  line-height: 100%;
  letter-spacing: 0;
  text-transform: capitalize;
}

@media (max-width: 1023px) {
  .navbar {
    width: 95%;
    height: 60px;
    padding: 15px 20px;
  }

  .logo {
    width: 120px;
    height: 32px;
  }

  .nav-center {
    display: none;
  }

  .nav-right {
    display: none;
  }

  .badge-text {
    font-size: 24px;
  }
}
</style>



