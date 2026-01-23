<template>
  <!-- SECTION STATS -->
  <section
    class="relative w-full min-h-[300px] overflow-hidden flex flex-col items-center justify-center py-12 md:py-20"
    style="gap: 20px;"
  >
    <!-- Background réseau -->
    <img
      src="/src/assets/images/7051fb991436a5681e0813e7c34c5f30853bbd5e.gif"
      alt="Background réseau"
      class="absolute inset-0 w-full h-full object-cover"
    />

    <!-- Overlay sombre pour meilleure lisibilité -->
    <div class="absolute inset-0 bg-black/30"></div>

    <!-- Texte au-dessus -->
    <div
      data-aos="fade-down"
      data-aos-delay="100"
      class="relative z-10 w-full max-w-[562px] px-4 text-2xl md:text-[40px] font-bold text-white text-center"
      style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
    >
      Agréé ARCEP • Agréé MTFP
    </div>

    <!-- Contenu central -->
    <div
      class="relative z-10 flex flex-col md:flex-row items-center justify-center w-full max-w-[1091px] gap-8 md:gap-20 px-4"
    >
      <!-- Stat 1 -->
      <div
        data-aos="fade-up"
        data-aos-delay="200"
        class="flex flex-col items-center justify-center w-full md:w-auto min-w-[200px] md:min-w-[242px] h-auto md:h-[120px] p-2 md:p-4"
      >
        <span
          ref="stat1Ref"
          class="text-center text-4xl md:text-6xl font-extrabold text-white"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          +{{ animatedStats.personnes }}
        </span>
        <p
          class="text-center w-full md:w-[222px] text-lg md:text-2xl font-normal text-white mt-1 md:mt-2"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          Personnes formées
        </p>
      </div>

      <!-- Stat 2 -->
      <div
        data-aos="fade-up"
        data-aos-delay="300"
        class="flex flex-col items-center justify-center w-full md:w-auto min-w-[200px] md:min-w-[242px] h-auto md:h-[120px] p-2 md:p-4"
      >
        <span
          ref="stat2Ref"
          class="text-center text-4xl md:text-6xl font-extrabold text-white"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          +{{ animatedStats.marches }}
        </span>
        <p
          class="text-center w-full md:w-[222px] text-lg md:text-2xl font-normal text-white mt-1 md:mt-2"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          Marchés exécutés
        </p>
      </div>

      <!-- Stat 3 -->
      <div
        data-aos="fade-up"
        data-aos-delay="400"
        class="flex flex-col items-center justify-center w-full md:w-auto min-w-[200px] md:min-w-[242px] h-auto md:h-[120px] p-2 md:p-4"
      >
        <span
          ref="stat3Ref"
          class="text-center text-4xl md:text-6xl font-extrabold text-white"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          +{{ animatedStats.partenaires }}
        </span>
        <p
          class="text-center w-full md:w-[222px] text-lg md:text-2xl font-normal text-white mt-1 md:mt-2"
          style="font-family: 'Be Vietnam Pro', sans-serif; line-height: 100%;"
        >
          Partenaires
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AOS from 'aos'

const stat1Ref = ref(null)
const stat2Ref = ref(null)
const stat3Ref = ref(null)

const animatedStats = ref({
  personnes: 0,
  marches: 0,
  partenaires: 0
})

const targetStats = {
  personnes: 150,
  marches: 45,
  partenaires: 10
}

let hasAnimated = false

// Fonction pour animer un nombre
const animateNumber = (start, end, duration, callback) => {
  const startTime = performance.now()
  const difference = end - start

  const animate = (currentTime) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    // Easing function (ease-out)
    const easeOut = 1 - Math.pow(1 - progress, 3)
    const current = Math.floor(start + difference * easeOut)
    
    callback(current)

    if (progress < 1) {
      requestAnimationFrame(animate)
    } else {
      callback(end)
    }
  }

  requestAnimationFrame(animate)
}

// Observer pour déclencher l'animation au scroll
let observer = null

onMounted(() => {
  AOS.refresh()

  // Créer un Intersection Observer
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true
          
          // Animer les statistiques
          animateNumber(0, targetStats.personnes, 2000, (value) => {
            animatedStats.value.personnes = value
          })

          setTimeout(() => {
            animateNumber(0, targetStats.marches, 2000, (value) => {
              animatedStats.value.marches = value
            })
          }, 200)

          setTimeout(() => {
            animateNumber(0, targetStats.partenaires, 2000, (value) => {
              animatedStats.value.partenaires = value
            })
          }, 400)
        }
      })
    },
    {
      threshold: 0.3 // Déclenche quand 30% de l'élément est visible
    }
  )

  // Observer la section
  if (stat1Ref.value) {
    observer.observe(stat1Ref.value.closest('section'))
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<style scoped>
/* Police personnalisée (à ajouter dans votre projet) */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700;800&display=swap');
</style>
