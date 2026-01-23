<template>
  <header class="header">
    <!-- NAVBAR -->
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
        <router-link to="/demander-devis" class="cta">
    <span class="cta-text">Demandez un devis</span>
    <img src="/src/assets/images/maki_arrow.png" alt="arrow" class="cta-icon" />
  </router-link>
      </div>

      
    </nav>

    <!-- HERO -->
    <div class="hero">
      <div class="overlay"></div>
      <div class="hero-content">
        <h1>À propos de nous</h1>
        <p class="breadcrumb">Home / A propos</p>
      </div>
    </div>

    <!-- BADGE -->
    <div class="badge">
  <span class="badge-text">Agréé ARCEP • Agréé MTFP</span>
</div>

  </header>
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
/* ===== RESET ===== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* ===== HEADER ===== */
.header {
  width: 1440px;
  height: 649px;
  position: relative;
  font-family: 'Poppins', sans-serif;
  overflow: hidden;
  margin: 0 auto;
}

/* ===== NAVBAR ===== */
.navbar {
  position: absolute;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  width: 1240px;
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

/* MENU */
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
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -8px; /* distance sous le texte */
  width: 0;
  height: 3px;
  background: #F2DA46; /* jaune */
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
 
}
.chevron-icon.open {
  transform: rotate(180deg); /* vers le bas */
}

/* Dropdown */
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
  border-top: none; /* pas de ligne au début */
}
/* CTA */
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

/* HERO */
.hero {
  position: relative;
  width: 1440px;
  height: 538px;
  margin: 0 auto;
  padding: 38px 110px 200px 110px;
  background-image: url('/src/assets/images/f81b9ab24f6be0a24c6e6ca8118b1f0585b04874.jpg');
  background-size: cover;
  background-position: center;
}

.overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(3, 12, 91, 0.56);
}

.hero-content {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #ffffff;
  gap: 10px;
  justify-content: flex-end;
  padding-bottom: 10px;
}

.hero-content h1 {
  font-family: 'Langar', cursive;
  font-weight: 400;
  font-style: normal;
  font-size: 55px;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  color: #FFFFFF;
  margin-bottom: 12px;
}


.breadcrumb {
  font-size: 24px;
  opacity: 0.9;
}

/* BADGE */
.badge {
  position: relative;
  width: 1440px;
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
  z-index: 1; /* au-dessus */
  color: #fff;
  font-family: "Be Vietnam Pro", sans-serif;
  font-weight: 700;
  font-size: 40px;
  line-height: 100%;
  letter-spacing: 0;
  text-transform: capitalize;
}


</style>
