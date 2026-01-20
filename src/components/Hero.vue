<template>
  <section class="relative flex justify-center items-start overflow-hidden  pb-[30px] bg-site">
    <div class="relative w-full h-[350px] lg:h-[636px] overflow-hidden">
      <video autoplay loop muted class="w-full h-full object-cover">
        <source src="@/assets/videos/ITSupportSpecialist.mp4" type="video/mp4" />
        Votre navigateur ne supporte pas la balise vidéo.
      </video>
      <!-- Overlay sombre -->
      <div class="absolute inset-0 bg-black/50"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-[rgba(3,12,91,0.3)] to-[rgba(5,19,145,0.4)]"></div>
      <div class="absolute top-0 left-0 right-0 z-20 flex justify-center pt-[30px] px-0 lg:px-[30px]">
        <Header />
        <MobileNavbar />
      </div>
      <!-- Contenu texte overlay pour desktop -->
      <div class="absolute inset-0 z-10 hidden lg:flex flex-col items-center justify-start pt-12 px-4">
        <!-- Contenu principal pour desktop -->
        <div class="hidden lg:flex w-[1240px] h-[379px] px-[30px] pr-[20px] flex-col gap-[24px] opacity-100 max-w-full mt-auto mb-12">
          <h1 class="hero-title w-[815px] h-[180px] text-[55px] leading-[60px] tracking-[0] font-langar font-normal text-white opacity-100">
            <span v-html="displayedText"></span><span v-if="showCursor" class="typewriter-cursor">|</span>
          </h1>
          <p v-if="showDescription" class="hero-description w-[597px] h-auto text-[20px] leading-[24px] tracking-[0] font-be-vietnam font-normal text-white opacity-100">
            <span class="font-bold">DELCOM Group</span> est une entreprise spécialisée dans les mesures et audits des rayonnements électromagnétiques non ionisants, réseaux informatiques et de télécommunications, le déploiement de la fibre optique, ainsi que la formation pratique aux métiers du numérique.
          </p>
          <div v-if="showButton" class="hero-button">
            <button class="savoir-btn flex items-center justify-center gap-[10px]">
              <span class="savoir-text">En savoir plus</span>
              <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="savoir-icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import Header from '@/components/header.vue';
import MobileNavbar from '@/components/MobileNavbar.vue';

const isExpertiseOpen = ref(false);
const isFormationsOpen = ref(false);

// Animation typewriter
const textParts = [
  { text: 'Des ', isHighlight: false },
  { text: 'solutions', isHighlight: true },
  { text: ' technologiques complètes pour connecter, sécuriser et former', isHighlight: false }
];

const displayedText = ref('');
const showDescription = ref(false);
const showButton = ref(false);
const showCursor = ref(true);
let typewriterInterval = null;
let currentPartIndex = 0;
let currentCharIndex = 0;

function startTypewriter() {
  displayedText.value = '';
  currentPartIndex = 0;
  currentCharIndex = 0;
  showDescription.value = false;
  showButton.value = false;
  showCursor.value = true;
  
  // Calculer la durée totale de l'animation
  const totalChars = textParts.reduce((sum, part) => sum + part.text.length, 0);
  const typewriterDuration = totalChars * 30; // 30ms par caractère
  
  typewriterInterval = setInterval(() => {
    if (currentPartIndex < textParts.length) {
      const currentPart = textParts[currentPartIndex];
      
      if (currentCharIndex < currentPart.text.length) {
        const char = currentPart.text[currentCharIndex];
        
        if (currentPart.isHighlight) {
          // Pour la partie highlightée, construire le span complet progressivement
          const partialText = currentPart.text.substring(0, currentCharIndex + 1);
          const beforeHighlight = textParts.slice(0, currentPartIndex).map(p => p.text).join('');
          displayedText.value = beforeHighlight + `<span class="text-yellow-400">${partialText}</span>`;
        } else {
          // Pour le texte normal, ajouter caractère par caractère
          const beforeText = textParts.slice(0, currentPartIndex).map(p => 
            p.isHighlight ? `<span class="text-yellow-400">${p.text}</span>` : p.text
          ).join('');
          displayedText.value = beforeText + currentPart.text.substring(0, currentCharIndex + 1);
        }
        
        currentCharIndex++;
      } else {
        // Passer à la partie suivante
        currentPartIndex++;
        currentCharIndex = 0;
        
        // Construire le texte complet jusqu'à présent
        displayedText.value = textParts.slice(0, currentPartIndex).map(p => 
          p.isHighlight ? `<span class="text-yellow-400">${p.text}</span>` : p.text
        ).join('');
      }
    } else {
      // Animation terminée - masquer le curseur après un court délai
      displayedText.value = textParts.map(p => 
        p.isHighlight ? `<span class="text-yellow-400">${p.text}</span>` : p.text
      ).join('');
      clearInterval(typewriterInterval);
      
      // Masquer le curseur après 500ms
      setTimeout(() => {
        showCursor.value = false;
        
        // Afficher la description après 300ms
        setTimeout(() => {
          showDescription.value = true;
          
          // Afficher le bouton après 500ms supplémentaires
          setTimeout(() => {
            showButton.value = true;
          }, 500);
        }, 300);
      }, 500);
    }
  }, 30); // Vitesse d'écriture (30ms par caractère)
}

function toggleExpertise() {
  isExpertiseOpen.value = !isExpertiseOpen.value;
  if (isExpertiseOpen.value) isFormationsOpen.value = false;
}

function toggleFormations() {
  isFormationsOpen.value = !isFormationsOpen.value;
  if (isFormationsOpen.value) isExpertiseOpen.value = false;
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
  // Démarrer l'animation après un court délai
  setTimeout(() => {
    startTypewriter();
  }, 500);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
  if (typewriterInterval) {
    clearInterval(typewriterInterval);
  }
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

/* Animations pour le texte du hero */
.hero-title {
  animation: fadeIn 0.5s ease-out;
  animation-fill-mode: both;
}


.typewriter-cursor {
  display: inline-block;
  animation: blink 1s infinite;
  margin-left: 2px;
  color: #F2DA46;
}

@keyframes blink {
  0%, 50% {
    opacity: 1;
  }
  51%, 100% {
    opacity: 0;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.hero-description {
  animation: fadeInUp 0.8s ease-out;
  animation-fill-mode: both;
}

.hero-button {
  animation: fadeInUp 0.8s ease-out;
  animation-fill-mode: both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Animation supplémentaire pour le mot "solutions" */
.hero-title .text-yellow-400 {
  display: inline-block;
  animation: highlightPulse 2s ease-in-out 1s infinite;
}

@keyframes highlightPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* Media Queries pour mobile/tablette uniquement */
@media (max-width: 1023px) {
  section {
    padding: 15px;
  }

  .relative.w\[1540px\] {
    width: calc(100% + 30px);
    height: 350px;
    border-radius: 25px;
    margin-left: -15px;
    margin-right: -15px;
  }
}
</style>
