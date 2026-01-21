<template>
  <section class="partenaires-section">
    <h2 class="title">Ils nous font déjà confiance</h2>

    <div class="slider-container">
      <!-- Flèche gauche -->
      <button class="arrow left" @click="prev">
        <img src="/src/assets/images/Vector-left.png" alt="Précédent" />
      </button>

      <!-- Zone visible -->
      <div class="logos-viewport">
        <!-- Piste qui défile -->
        <div
          class="logos-track"
          :style="{ transform: `translateX(-${currentOffset}px)` }"
        >
          <div
            class="logo"
            v-for="(logo, index) in logos"
            :key="index"
          >
            <img :src="logo.src" :alt="logo.alt" />
          </div>
        </div>
      </div>

      <!-- Flèche droite -->
      <button class="arrow right" @click="next">
        <img src="/src/assets/images/Vector-right.png" alt="Suivant" />
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const logos = [
  { src: '/src/assets/images/f5a803fced3adc42e5cf00cc9739795143368388.png', alt: 'Mapcom' },
  { src: '/src/assets/images/820adb56763a3ee2184346c5eb05f27a813b5c7e.png', alt: 'Barreau' },
  { src: '/src/assets/images/3a24f92a81c22982b53190d76bdc3bed951ae60d.png', alt: 'ISDCEL' },
  { src: '/src/assets/images/4fd1b530702ee754f5f10304033354a88c503a20.png', alt: 'Urphor' },
  { src: '/src/assets/images/25f10de13e520b5c326cb5109c9023fbddbf5417.png', alt: 'Urphor' },
  { src: '/src/assets/images/f5a803fced3adc42e5cf00cc9739795143368388.png', alt: 'Urphor' },
  { src: '/src/assets/images/820adb56763a3ee2184346c5eb05f27a813b5c7e.png', alt: 'Urphor' },
]

const logoWidth = 190
const gap = 80
const logosPerClick = 2
const step = logosPerClick * (logoWidth + gap)

const visibleLogos = 4
const currentOffset = ref(0)

const maxOffset = Math.max(
  0,
  (logos.length - visibleLogos) * (logoWidth + gap)
)

function next() {
  currentOffset.value = Math.min(
    currentOffset.value + step,
    maxOffset
  )
}

function prev() {
  currentOffset.value = Math.max(
    currentOffset.value - step,
    0
  )
}
</script>

<style scoped>
/* Police personnalisée */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@800&display=swap');

/* === STYLE ORIGINAL POUR PC (1440px) === */
.partenaires-section {
  background-color: #F6F7FF;
  width: 1440px;
  padding-top: 20px;
  padding-bottom: 50px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 47px;
}

.title {
  width: 1440px;
  height: 51px;
  margin: 0 auto;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-size: 40px;
  font-weight: 800;
  line-height: 100%;
  text-align: center;
  color: #2F0000;
}

.slider-container {
  width: 1440px;
  height: 132px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 90px;
}

.arrow {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: transparent;
}

.logos-viewport {
  width: 880px; /* 4 logos visibles */
  overflow: hidden;
}

.logos-track {
  display: flex;
  align-items: center;
  gap: 60px;
  transition: transform 0.4s ease;
  will-change: transform;
}

.logo {
  width: 190px;
  height: 132px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
}

.logo img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  filter: grayscale(100%);
  transition: filter 0.3s ease;
}

.logo:hover {
  transform: translateY(-6px) scale(1.05);
}

.logo:hover img {
  filter: grayscale(0%);
}

/* === RESPONSIVE POUR MOBILE/TABLETTE (< 1440px) === */
@media (max-width: 1439px) {
  .partenaires-section {
    width: 100%;
    padding: 20px 10px 50px;
    margin: 0;
  }

  .title {
    width: 100%;
    font-size: 32px;
  }

  .slider-container {
    width: 100%;
    height: auto;
    flex-direction: column;
    gap: 20px;
  }

  .logos-viewport {
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
  }

  .logos-track {
    gap: 30px;
  }

  .logo {
    width: 140px;
    height: 100px;
  }

  /* Les flèches et le titre restent strictement identiques */
  .arrow {
    width: 60px;
    height: 60px;
  }
}
</style>
